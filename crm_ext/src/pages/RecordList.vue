<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="[{ label: __(section.label) }]" />
    </template>
    <template #right-header>
      <Dropdown :options="menuOptions" placement="right">
        <Button variant="subtle" :aria-label="__('More')">
          <LucideEllipsis class="size-4" />
        </Button>
      </Dropdown>
      <Button variant="solid" :label="__('Create')" @click="open('new')">
        <template #prefix><LucidePlus class="size-4" /></template>
      </Button>
    </template>
  </LayoutHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <!-- quick filters, as on CRM's own lists -->
    <div class="flex flex-wrap items-center gap-2 px-5 py-3">
      <template v-for="filter in quickFilters" :key="filter.key">
        <div v-if="filter.type === 'select'" class="w-44 shrink-0 [&_button]:w-full">
          <Select
            v-model="quick[filter.key]"
            :placeholder="__(filter.label)"
            :options="[
              { label: __('Any {0}', [__(filter.label).toLowerCase()]), value: ANY },
              ...filter.options.map((o) => ({ label: __(o.label), value: o.value })),
            ]"
          />
        </div>
        <div v-else class="w-52 shrink-0">
          <TextInput v-model="quick[filter.key]" :type="inputType(filter)" :placeholder="__(filter.label)" :title="__(filter.label)" />
        </div>
      </template>
      <Button v-if="search" variant="ghost" :label="__('Clear')" @click="clearFilters" />
      <span class="ml-auto text-sm text-ink-gray-5">
        {{ total === null ? '' : __('{0} records', [total]) }}
      </span>
      <Button :aria-label="__('Reload')" :title="__('Reload')" :loading="loading" @click="load()">
        <LucideRefreshCw v-if="!loading" class="size-4" />
      </Button>
      <ColumnsMenu
        :columns="columns"
        :available="availableColumns"
        :defaults="section.columns"
        @update:columns="setColumns"
      />
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
      <div v-if="loading && !rows.length" class="flex justify-center py-16 text-ink-gray-5">
        <LoadingIndicator class="size-5" />
      </div>
      <div
        v-else-if="!rows.length"
        class="flex flex-col items-center gap-3 py-20 text-center"
      >
        <span class="text-base font-medium text-ink-gray-8">
          {{ search ? __('Nothing matches these filters') : __('No {0} yet', [__(section.label).toLowerCase()]) }}
        </span>
        <Button v-if="!search" :label="__('Create')" @click="open('new')">
          <template #prefix><LucidePlus class="size-4" /></template>
        </Button>
      </div>
      <div v-else class="overflow-hidden rounded-lg border border-outline-gray-2">
        <div
          class="grid items-center gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6"
          :style="gridStyle"
        >
          <Checkbox
            v-if="canDelete"
            :model-value="allSelected"
            :indeterminate="someSelected && !allSelected"
            :aria-label="__('Select all')"
            @update:model-value="toggleAll"
          />
          <span v-for="column in columns" :key="column.key" class="truncate">
            {{ __(column.label) }}
          </span>
        </div>
        <a
          v-for="row in rows"
          :key="row.name"
          :href="hrefFor(row.name)"
          class="grid cursor-pointer items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1"
          :style="gridStyle"
          @click="(event) => onRowClick(event, row.name)"
        >
          <span v-if="canDelete" class="flex items-center" @click.stop.prevent="toggle(row.name)">
            <Checkbox
              class="pointer-events-none"
              :model-value="selected.has(row.name)"
              :aria-label="__('Select')"
              tabindex="-1"
            />
          </span>
          <span
            v-for="(column, idx) in columns"
            :key="column.key"
            class="truncate"
            :class="idx === 0 && 'font-medium text-ink-gray-9'"
          >
            <Badge
              v-if="column.type === 'status' && row[column.key]"
              variant="subtle"
              :theme="STATUS_THEMES[row[column.key]] || 'gray'"
              :label="__(row[column.key])"
            />
            <template v-else>{{ display(row, column) }}</template>
          </span>
        </a>
        <button
          v-if="rows.length < total"
          type="button"
          class="w-full py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1"
          @click="load(true)"
        >
          {{ __('Show more ({0} left)', [total - rows.length]) }}
        </button>
      </div>
    </div>
  </div>

  <CustomizeQuickFilters
    v-model="customizing"
    :doctype="section.doctype"
    :label="section.label"
    :current="quickFilters.map((f) => ({ fieldname: f.key, label: f.label }))"
    @saved="loadQuickFilters"
  />

  <Dialog v-model:open="exporting" :title="__('Export {0}', [__(section.label)])" size="sm">
    <template #default>
      <div class="flex flex-col gap-3">
        <FormControl
          v-model="exportFormat"
          type="select"
          :label="__('Format')"
          :options="[{ label: 'Excel', value: 'Excel' }, { label: 'CSV', value: 'CSV' }]"
        />
        <FormControl
          v-if="selected.size"
          v-model="exportScope"
          type="select"
          :label="__('Records')"
          :options="[
            { label: __('Selected ({0})', [selected.size]), value: 'selected' },
            { label: search ? __('All matching the filters ({0})', [total]) : __('All ({0})', [total]), value: 'all' },
          ]"
        />
        <p v-else class="text-sm text-ink-gray-6">
          {{ search ? __('Exports the {0} records that match the filters.', [total]) : __('Exports all {0} records.', [total]) }}
        </p>
      </div>
    </template>
    <template #actions>
      <div class="flex justify-end gap-2">
        <Button :label="__('Cancel')" @click="exporting = false" />
        <Button variant="solid" :label="__('Download')" :disabled="!total" @click="exportRows" />
      </div>
    </template>
  </Dialog>

  <!-- the bar CRM's own lists show when rows are selected -->
  <div
    v-if="selected.size"
    class="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-outline-gray-2 bg-surface-modal px-4 py-2 shadow-xl"
  >
    <span class="text-base text-ink-gray-8">
      {{ __('{0} selected', [selected.size]) }}
    </span>
    <Button :label="__('Export')" @click="openExport" />
    <Button theme="red" :label="__('Delete')" :loading="deleting" @click="confirmDelete" />
    <Button variant="ghost" :aria-label="__('Clear selection')" @click="selected = new Set()">
      <LucideX class="size-4" />
    </Button>
  </div>
</template>

<script setup>
// The list page of one added DocType: search, the main columns, newest first,
// and a Create button. A row opens the record page.
import LayoutHeader from '@/components/LayoutHeader.vue'
import ColumnsMenu from '@/components/ColumnsMenu.vue'
import CustomizeQuickFilters from '@/components/CustomizeQuickFilters.vue'
import LucideRefreshCw from '~icons/lucide/refresh-cw'
import LucideDownload from '~icons/lucide/download'
import LucideEllipsis from '~icons/lucide/ellipsis'
import LucideListFilter from '~icons/lucide/list-filter'
import LucidePlus from '~icons/lucide/plus'
import LucideUpload from '~icons/lucide/upload'
import LucideX from '~icons/lucide/x'
import { globalStore } from '@/stores/global'
import { asFilter, inputType, toCondition } from '@/utils/quickFilters.js'
import { Badge, Breadcrumbs, Checkbox, Dropdown, LoadingIndicator, Select, TextInput, call, dayjs, toast } from 'frappe-ui'
import { computed, h, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({ section: { type: Object, required: true } })

const PAGE = 20
const STATUS_THEMES = {
  Draft: 'gray',
  Scheduled: 'blue',
  Queued: 'blue',
  'In Progress': 'orange',
  Paused: 'orange',
  Completed: 'green',
  'Partially Failed': 'orange',
  Failed: 'red',
  Cancelled: 'gray',
}

const router = useRouter()
const rows = ref([])

// Columns: the user's choice for this list, kept in this browser, else the section's
const COLUMNS_KEY = `msuite:columns:${currentUser()}:${props.section.doctype}`
const columns = ref(savedColumns() || props.section.columns.map((c) => ({ ...c })))
const availableColumns = ref([])

// The signed-in user, from Frappe's user_id cookie
function currentUser() {
  const match = document.cookie.match(/(?:^|; )user_id=([^;]*)/)
  return match ? decodeURIComponent(match[1]) : 'Guest'
}

function savedColumns() {
  try {
    const saved = JSON.parse(localStorage.getItem(COLUMNS_KEY) || 'null')
    return Array.isArray(saved) && saved.length ? saved : null
  } catch {
    return null
  }
}

function setColumns(next) {
  const isDefault = JSON.stringify(next.map((c) => c.key)) === JSON.stringify(props.section.columns.map((c) => c.key))
  columns.value = isDefault ? props.section.columns.map((c) => ({ ...c })) : next
  if (isDefault) localStorage.removeItem(COLUMNS_KEY)
  else localStorage.setItem(COLUMNS_KEY, JSON.stringify(next))
  load()
}

// A field as a column: dates as dates, numbers as numbers, status as a badge
function asColumn(field) {
  const type = ['Date', 'Datetime'].includes(field.fieldtype)
    ? 'datetime'
    : ['Int', 'Float', 'Currency', 'Percent'].includes(field.fieldtype)
      ? 'number'
      : field.fieldname === 'status'
        ? 'status'
        : 'text'
  return { key: field.fieldname, label: field.label, type }
}

async function loadAvailableColumns() {
  try {
    const fields = await call('crm.api.doc.get_filterable_fields', { doctype: props.section.doctype })
    // the record's own fields, and when it was made or changed
    availableColumns.value = (fields || [])
      .filter((f) => !f.fieldname.startsWith('_') && !['name', 'owner', 'modified_by'].includes(f.fieldname))
      .map(asColumn)
  } catch {
    availableColumns.value = []
  }
}
loadAvailableColumns()
const total = ref(null)
// One box per filter. They come from CRM's quick filter settings for the
// DocType, as on CRM's own lists, else from the section's defaults.
const savedFilters = ref(null)
const quickFilters = computed(() => {
  if (savedFilters.value) return savedFilters.value
  const defaults = props.section.filters || [{ key: props.section.searchField, label: 'Search', type: 'text' }]
  return defaults.map((f) => ({ ...f, options: (f.options || []).map((o) => ({ label: o, value: o })) }))
})

// A CRM quick filter field as a filter box: dropdowns for Select and Check
async function loadQuickFilters() {
  try {
    const res = await call('msuite_campaigns.crm_ext.get_list_quick_filters', { doctype: props.section.doctype })
    // not customized yet: the section's own defaults
    savedFilters.value = res?.customized ? (res.filters || []).map(asFilter) : null
  } catch {
    savedFilters.value = null
  }
  // drop values of filters no longer shown
  for (const key of Object.keys(quick)) {
    if (!quickFilters.value.some((f) => f.key === key)) delete quick[key]
  }
}
loadQuickFilters()

// The "⋯" menu: as on CRM's own lists
const customizing = ref(false)
const exporting = ref(false)
const exportFormat = ref('Excel')
// With rows selected, the export is of those rows unless "All" is chosen
const exportScope = ref('selected')

function openExport() {
  exportScope.value = selected.value.size ? 'selected' : 'all'
  exporting.value = true
}

function exportingSelected() {
  return exportScope.value === 'selected' && selected.value.size > 0
}
const menuOptions = computed(() => [
  {
    label: __('Import'),
    icon: () => h(LucideDownload, { class: 'size-4' }),
    onClick: () => router.push({ name: 'NewDataImport', params: { doctype: props.section.doctype } }),
  },
  {
    label: __('Export'),
    icon: () => h(LucideUpload, { class: 'size-4' }),
    onClick: openExport,
  },
  {
    label: __('Customize Quick Filters'),
    icon: () => h(LucideListFilter, { class: 'size-4' }),
    onClick: () => (customizing.value = true),
  },
])

// Downloads the selected or filtered records with Frappe's report export, as CRM does
function exportRows() {
  const params = new URLSearchParams({
    file_format_type: exportFormat.value,
    title: props.section.label,
    doctype: props.section.doctype,
    fields: JSON.stringify(['name', ...columns.value.map((c) => c.key)]),
    filters: JSON.stringify(exportingSelected() ? [['name', 'in', [...selected.value]]] : filters()),
    order_by: 'modified desc',
    page_length: String(exportingSelected() ? selected.value.size : total.value || 0),
    view: 'Report',
  })
  window.location.href = `/api/method/frappe.desk.reportview.export_query?${params}`
  exporting.value = false
}
const quick = reactive({})
// What is filtered on, as one string: tells a stale response from the current one
const search = computed(() =>
  quickFilters.value
    .map((f) => filterValue(f))
    .filter(Boolean)
    .join('|'),
)

// A dropdown's "Any …" choice: an empty value cannot be an option
const ANY = '__any__'

function filterValue(filter) {
  const value = String(quick[filter.key] || '').trim()
  return value === ANY ? '' : value
}

function clearFilters() {
  for (const f of quickFilters.value) quick[f.key] = ''
}
const loading = ref(false)

// Rows can be selected and deleted when the section has a delete method
const canDelete = computed(() => Boolean(props.section.deleteMethod))
const { $dialog } = globalStore()
const selected = ref(new Set())
const deleting = ref(false)

const gridStyle = computed(() => ({
  gridTemplateColumns: [
    ...(canDelete.value ? ['1rem'] : []),
    ...columns.value.map((c) => `minmax(0,${c.width || '1fr'})`),
  ].join(' '),
}))

const allSelected = computed(() => rows.value.length > 0 && rows.value.every((r) => selected.value.has(r.name)))
const someSelected = computed(() => rows.value.some((r) => selected.value.has(r.name)))

function toggle(name) {
  const next = new Set(selected.value)
  next.has(name) ? next.delete(name) : next.add(name)
  selected.value = next
}

function toggleAll() {
  selected.value = allSelected.value ? new Set() : new Set(rows.value.map((r) => r.name))
}

function confirmDelete() {
  const count = selected.value.size
  const what = __(props.section.label).toLowerCase()
  $dialog({
    title: __('Delete {0} {1}?', [count, what]),
    message: props.section.deleteNote
      ? __(props.section.deleteNote)
      : __('This cannot be undone.'),
    size: 'sm',
    actions: [
      { label: __('Keep them'), onClick: ({ close }) => close() },
      {
        label: __('Delete'),
        variant: 'solid',
        theme: 'red',
        onClick: ({ close }) => {
          close()
          deleteSelected()
        },
      },
    ],
  })
}

async function deleteSelected(unlink = false) {
  deleting.value = true
  try {
    const res = await call(props.section.deleteMethod, {
      names: JSON.stringify([...selected.value]),
      ...(unlink ? { unlink: 1 } : {}),
    })
    const deleted = Array.isArray(res?.deleted) ? res.deleted.length : Number(res?.deleted || 0)
    const failed = res?.failed || []
    // linked ones get their own question instead of an error
    const linked = !unlink && props.section.unlinkNote ? failed.filter((f) => f.linked) : []
    const others = failed.filter((f) => !linked.includes(f))
    if (deleted) toast.success(__('Deleted {0}', [deleted]))
    if (others.length) {
      const titles = Object.fromEntries(rows.value.map((r) => [r.name, r[columns.value[0].key] || r.name]))
      const lines = others.slice(0, 3).map((f) => `${titles[f.name] || f.name}: ${f.reason}`)
      if (others.length > 3) lines.push(__('and {0} more', [others.length - 3]))
      toast.error(__('Not deleted: {0}', [lines.join('; ')]))
    }
    // keep the ones that could not go selected, so they can be dealt with
    selected.value = new Set(failed.map((f) => f.name))
    if (linked.length) offerUnlink(linked.map((f) => f.name))
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not delete'))
  } finally {
    deleting.value = false
    load()
  }
}

// Some records are kept only because other records point at them: offer to
// clear those references and delete again.
function offerUnlink(names) {
  const count = names.length
  const what = __(props.section.label).toLowerCase()
  $dialog({
    title: __('Unlink and delete {0} {1}?', [count, what]),
    message: __(props.section.unlinkNote),
    size: 'sm',
    actions: [
      { label: __('Keep them'), onClick: ({ close }) => close() },
      {
        label: __('Unlink and delete'),
        variant: 'solid',
        theme: 'red',
        onClick: ({ close }) => {
          close()
          selected.value = new Set(names)
          deleteSelected(true)
        },
      },
    ],
  })
}

// A text box matches part of the value, a dropdown the whole of it.
function filters() {
  const out = []
  for (const f of quickFilters.value) {
    const value = filterValue(f)
    if (!value) continue
    out.push(toCondition(f, value))
  }
  return out
}

async function load(more = false) {
  loading.value = true
  const asked = search.value
  try {
    const args = {
      doctype: props.section.doctype,
      fields: ['name', ...columns.value.map((c) => c.key)],
      filters: filters(),
      order_by: 'modified desc',
      limit_start: more ? rows.value.length : 0,
      limit_page_length: PAGE,
    }
    const [page, count] = await Promise.all([
      call('frappe.client.get_list', args),
      more ? total.value : call('frappe.client.get_count', { doctype: props.section.doctype, filters: filters() }),
    ])
    if (asked !== search.value) return
    rows.value = more ? [...rows.value, ...page] : page
    total.value = count
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not load the list'))
  } finally {
    loading.value = false
  }
}

let timer = null
watch(search, () => {
  clearTimeout(timer)
  timer = setTimeout(() => load(), 300)
})
load()

function display(row, column) {
  const value = row[column.key]
  if (value === null || value === undefined || value === '') return '—'
  if (column.type === 'datetime') return dayjs(value).format(String(value).length > 10 ? 'D MMM YYYY, h:mm a' : 'D MMM YYYY')
  return value
}

function routeTo(docname) {
  return { name: props.section.recordRoute, params: { docname } }
}

function hrefFor(docname) {
  return router.resolve(routeTo(docname)).href
}

function open(docname) {
  router.push(routeTo(docname))
}

function onRowClick(event, docname) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  open(docname)
}
</script>
