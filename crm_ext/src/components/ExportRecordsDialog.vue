<template>
  <Dialog v-model:open="open" :title="__('Export {0}', [__(label)])" size="3xl">
    <template #default>
      <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5"><LoadingIndicator class="size-5" /></div>
      <ErrorMessage v-else-if="loadError" :message="loadError" />
      <div v-else class="export-body flex flex-col gap-5">
        <div class="grid grid-cols-2 gap-3">
          <FormControl
            v-model="fileType"
            type="select"
            :label="__('File Type')"
            :options="[{ label: 'Excel', value: 'Excel' }, { label: 'CSV', value: 'CSV' }]"
          />
          <FormControl
            v-if="selected.length"
            v-model="scope"
            type="select"
            :label="__('Records')"
            :options="[{ label: __('Selected ({0})', [selected.length]), value: 'selected' }, { label: __('All that match the filters'), value: 'all' }]"
          />
        </div>

        <section v-if="scope === 'all'" class="flex flex-col gap-2" :aria-label="__('Filters')">
          <span class="text-sm text-ink-gray-6">{{ __('Filters') }}</span>
          <div v-for="(row, idx) in rows" :key="row.id" class="filter-row" role="group" :aria-label="__('Filter {0}', [idx + 1])">
            <Autocomplete
              :model-value="row.fieldname"
              :options="filterFields.map((f) => ({ label: __(f.label), value: f.fieldname }))"
              :placeholder="__('Select a field')"
              @update:model-value="(choice) => setField(row, choice?.value ?? choice)"
            />
            <FormControl
              type="select"
              :model-value="row.condition"
              :aria-label="__('Condition')"
              :options="conditionsFor(fieldOf(row)).map((o) => ({ ...o, label: __(o.label) }))"
              @update:model-value="(condition) => setCondition(row, condition)"
            />
            <div v-if="kindOf(row) === 'dates'" class="flex items-center gap-2">
              <TextInput v-model="row.value" type="date" class="flex-1" :aria-label="__('From')" />
              <TextInput v-model="row.to" type="date" class="flex-1" :aria-label="__('To')" />
            </div>
            <FormControl
              v-else-if="kindOf(row) === 'select'"
              v-model="row.value"
              type="select"
              :aria-label="__('Value')"
              :placeholder="__('Select')"
              :options="valueOptions(fieldOf(row), row.condition).map((o) => ({ ...o, label: statusLabel(o.label) }))"
            />
            <Link v-else-if="kindOf(row) === 'link'" v-model="row.value" :doctype="fieldOf(row).options" :placeholder="__('Select')" />
            <TextInput
              v-else
              v-model="row.value"
              :type="kindOf(row)"
              :aria-label="__('Value')"
              :placeholder="row.condition.endsWith('in') ? __('Values, separated by commas') : __('Value')"
            />
            <Button variant="ghost" :aria-label="__('Remove filter {0}', [idx + 1])" @click="rows.splice(idx, 1)"><LucideX class="size-4" /></Button>
          </div>
          <div class="flex gap-2">
            <Button :label="__('Add a Filter')" @click="addRow">
              <template #prefix><LucidePlus class="size-4" /></template>
            </Button>
            <Button v-if="rows.length" variant="ghost" :label="__('Clear')" @click="rows = []" />
          </div>
        </section>

        <div class="flex gap-2">
          <Button :label="__('Select All')" @click="checkAll(true)" />
          <Button :label="__('Unselect All')" @click="checkAll(false)" />
        </div>
        <section v-for="table in tables" :key="table.doctype" class="flex flex-col gap-2" :aria-label="__(table.doctype)">
          <span class="text-sm text-ink-gray-6">{{ __(table.doctype) }}</span>
          <div class="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-3">
            <Checkbox
              v-for="field in table.fields"
              :key="field.fieldname"
              v-model="checked[table.doctype][field.fieldname]"
              :label="__(field.label)"
              :class="field.reqd && 'required'"
            />
          </div>
        </section>

        <Checkbox v-model="plain" :label="__('Export without main header')" />
      </div>
    </template>
    <template #actions>
      <div class="flex items-center justify-end gap-2">
        <span class="mr-auto text-sm text-ink-gray-6" aria-live="polite">{{ summary }}</span>
        <Button :label="__('Cancel')" @click="open = false" />
        <Button variant="solid" :label="__('Export')" :loading="exporting" :disabled="!canExport" @click="run" />
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// Exports records of a list with the options of Desk's Data Export page, and with its exporter.
import Autocomplete from '@/components/frappe-ui/Autocomplete.vue'
import Link from '@/components/Controls/Link.vue'
import { statusLabel } from '@/utils'
import { STANDARD_FIELDS, conditionsFor, fromFilter, toFilter, valueKind, valueOptions } from '@/utils/exportFilters.js'
import LucidePlus from '~icons/lucide/plus'
import LucideX from '~icons/lucide/x'
import { Checkbox, Dialog, ErrorMessage, FormControl, LoadingIndicator, TextInput, call, toast } from 'frappe-ui'
import { computed, reactive, ref, watch } from 'vue'

const props = defineProps({
  doctype: { type: String, required: true },
  label: { type: String, required: true },
  // Names of the records selected in the list
  selected: { type: Array, default: () => [] },
  // The filters of the list, [[fieldname, condition, value]]: the dialog starts with them
  filters: { type: Array, default: () => [] },
})
const open = defineModel('open', { type: Boolean, default: false })

const NO_VALUE = ['Section Break', 'Column Break', 'Tab Break', 'HTML', 'Table', 'Table MultiSelect', 'Button', 'Image', 'Fold', 'Heading']
const TABLES = ['Table', 'Table MultiSelect']

// --- the fields: of the DocType, then of each of its tables ---
const loading = ref(false)
const loadError = ref('')
const tables = ref([]) // [{ doctype, fields }]
const checked = reactive({}) // DocType -> fieldname -> whether it is exported

async function loadFields() {
  if (tables.value.length) return
  loading.value = true
  loadError.value = ''
  try {
    const { docs } = await call('frappe.desk.form.load.getdoctype', { doctype: props.doctype })
    const metas = Object.fromEntries(docs.map((meta) => [meta.name, meta]))
    const own = metas[props.doctype]
    const names = [...new Set([props.doctype, ...own.fields.filter((f) => TABLES.includes(f.fieldtype)).map((f) => f.options)])]
    const added = STANDARD_FIELDS.filter((f) => ['owner', 'creation'].includes(f.fieldname))
    const found = names
      .filter((name) => metas[name])
      .map((name) => ({ doctype: name, fields: [...metas[name].fields.filter((f) => f.label && !f.hidden && !NO_VALUE.includes(f.fieldtype)), ...added] }))
    for (const { doctype, fields } of found) checked[doctype] = Object.fromEntries(fields.map((f) => [f.fieldname, true]))
    tables.value = found
  } catch (err) {
    loadError.value = err.messages?.[0] || __('Could not load the fields')
  } finally {
    loading.value = false
  }
}

function checkAll(value) {
  for (const fields of Object.values(checked)) for (const name of Object.keys(fields)) fields[name] = value
}

const columns = computed(() =>
  Object.fromEntries(tables.value.map(({ doctype, fields }) => [doctype, fields.map((f) => f.fieldname).filter((name) => checked[doctype][name])])),
)

// --- the filters ---
let lastId = 0
const rows = ref([])
const filterFields = computed(() => {
  const own = (tables.value[0]?.fields || []).filter((f) => !STANDARD_FIELDS.some((s) => s.fieldname === f.fieldname))
  return [...own, ...STANDARD_FIELDS]
})
const fieldOf = (row) => filterFields.value.find((f) => f.fieldname === row.fieldname) || STANDARD_FIELDS[0]
const kindOf = (row) => valueKind(fieldOf(row), row.condition)

function addRow() {
  const row = reactive({ id: ++lastId, fieldname: '', condition: '', value: '', to: '' })
  setField(row, filterFields.value[0].fieldname)
  rows.value.push(row)
}

function setField(row, fieldname) {
  if (!fieldname || fieldname === row.fieldname) return
  row.fieldname = fieldname
  row.condition = ''
  setCondition(row, conditionsFor(fieldOf(row))[0].value)
}

function setCondition(row, condition) {
  // "Like" to "Equals" keeps the text, but a period is not a date
  const before = row.condition && kindOf(row)
  row.condition = condition
  if (before !== kindOf(row) || kindOf(row) === 'select') Object.assign(row, { value: '', to: '' })
}

// --- how many records ---
const scope = ref('all')
const exportFilters = computed(() =>
  scope.value === 'selected' ? [['name', 'in', [...props.selected]]] : rows.value.map(toFilter).filter(Boolean),
)
const unfinished = computed(() => scope.value === 'all' && rows.value.some((row) => !toFilter(row)))
const count = ref(null) // null while counting
const countError = ref('')

let timer = null
let asked = 0
function recount() {
  clearTimeout(timer)
  count.value = null
  countError.value = ''
  const id = ++asked
  timer = setTimeout(async () => {
    try {
      const found = await call('frappe.client.get_count', { doctype: props.doctype, filters: exportFilters.value })
      if (id === asked) count.value = found
    } catch (err) {
      if (id === asked) countError.value = err.messages?.[0] || __('Could not count the records')
    }
  }, 300)
}
watch(() => JSON.stringify(exportFilters.value), () => open.value && recount())

watch(open, async (isOpen) => {
  if (!isOpen) return
  scope.value = props.selected.length ? 'selected' : 'all'
  await loadFields()
  rows.value = props.filters.map((filter) => ({ id: ++lastId, ...fromFilter(filter) }))
  recount()
})

const summary = computed(() => {
  if (loading.value || loadError.value) return ''
  if (countError.value) return countError.value
  if (unfinished.value) return __('Give each filter a value, or remove it.')
  if (!columns.value[props.doctype]?.length) return __('Select at least one field of {0}.', [__(props.doctype)])
  if (count.value === null) return __('Counting…')
  if (!count.value) return __('No records match these filters.')
  return count.value === 1 ? __('Exports 1 record.') : __('Exports {0} records.', [count.value])
})

// --- the file ---
const fileType = ref('Excel')
const plain = ref(true)
const exporting = ref(false)
const canExport = computed(() => !exporting.value && !unfinished.value && Boolean(count.value) && Boolean(columns.value[props.doctype]?.length))

async function run() {
  exporting.value = true
  const withTables = tables.value.slice(1).some(({ doctype }) => columns.value[doctype].length)
  const body = new URLSearchParams({
    doctype: props.doctype,
    select_columns: JSON.stringify(columns.value),
    filters: JSON.stringify(exportFilters.value),
    file_type: fileType.value,
    template: String(!plain.value),
    export_without_column_meta: String(plain.value),
    with_data: '1',
    // empty is "no": without the tables' columns the file has no empty ones for them
    all_doctypes: withTables ? '1' : '',
  })
  try {
    const res = await fetch('/api/method/frappe.core.doctype.data_export.exporter.export_data', {
      method: 'POST',
      headers: { 'X-Frappe-CSRF-Token': window.csrf_token, Accept: 'application/json' },
      body,
    })
    // a refusal comes as JSON, "no data" as a page
    if (!res.ok || !res.headers.get('content-disposition')) throw new Error(res.status === 403 ? __('You are not allowed to export these records') : '')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(await res.blob())
    link.download = `${props.label}.${fileType.value === 'Excel' ? 'xlsx' : 'csv'}`
    link.click()
    URL.revokeObjectURL(link.href)
    open.value = false
  } catch (err) {
    toast.error(err.message || __('Could not export the records'))
  } finally {
    exporting.value = false
  }
}
</script>

<style scoped>
.export-body {
  max-height: 62vh;
  overflow-y: auto;
  /* room for focus rings, which the scroll box would cut */
  margin: -4px;
  padding: 4px;
}
.filter-row {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr) minmax(0, 1.6fr) auto;
  align-items: center;
  gap: 0.5rem;
}
/* as on Desk's page: a mandatory field is red */
.required :deep(label) {
  color: var(--ink-red-6, #cc2929);
}
</style>
