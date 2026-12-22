<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="[{ label: __(section.label) }]" />
    </template>
    <template #right-header>
      <Button variant="solid" :label="__('Add')" @click="openAdd">
        <template #prefix><LucidePlus class="size-4" /></template>
      </Button>
      <Dropdown :options="menuOptions" placement="right">
        <Button variant="subtle" :aria-label="__('More')">
          <LucideEllipsis class="size-4" />
        </Button>
      </Dropdown>
    </template>
  </LayoutHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <!-- quick filters, as on the other lists -->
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
        <div v-else class="w-56 shrink-0">
          <TextInput v-model="quick[filter.key]" :type="inputType(filter)" :placeholder="__(filter.label)" :title="__(filter.label)" />
        </div>
      </template>
      <Button v-if="search" variant="ghost" :label="__('Clear')" @click="clearFilters" />
      <span class="ml-auto text-sm text-ink-gray-5">
        {{ total === null ? '' : __('{0} unsubscribed', [total]) }}
      </span>
      <Button :aria-label="__('Reload')" :title="__('Reload')" :loading="loading" @click="load()">
        <LucideRefreshCw v-if="!loading" class="size-4" />
      </Button>
      <ColumnsMenu :columns="columns" :available="ALL_COLUMNS" :defaults="DEFAULT_COLUMNS" @update:columns="setColumns" />
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
      <div v-if="loading && !rows.length" class="flex justify-center py-16 text-ink-gray-5">
        <LoadingIndicator class="size-5" />
      </div>
      <div v-else-if="!rows.length" class="flex flex-col items-center gap-2 py-20 text-center">
        <span class="text-base font-medium text-ink-gray-8">
          {{ search ? __('Nothing matches these filters') : __('No one has unsubscribed yet') }}
        </span>
        <span v-if="!search" class="text-sm text-ink-gray-5">
          {{ __('People who click Unsubscribe in a broadcast email show here.') }}
        </span>
      </div>
      <div v-else class="overflow-hidden rounded-lg border border-outline-gray-2">
        <div
          class="grid items-center gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6"
          :style="grid"
        >
          <Checkbox
            v-if="canDelete"
            :model-value="allSelected"
            :indeterminate="someSelected && !allSelected"
            :aria-label="__('Select all')"
            @update:model-value="toggleAll"
          />
          <span v-for="column in columns" :key="column.key" class="truncate">{{ __(column.label) }}</span>
        </div>
        <div
          v-for="row in rows"
          :key="row.name"
          role="link"
          tabindex="0"
          class="grid cursor-pointer items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1"
          :style="grid"
          @click="(event) => openRecord(event, row.name)"
          @keydown.enter="(event) => openRecord(event, row.name)"
        >
          <span v-if="canDelete" class="flex items-center" @click.stop="toggle(row.name)">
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
            :title="column.key === 'email' ? row.email : undefined"
          >
            <a
              v-if="column.key === 'broadcast' && row.broadcast"
              :href="broadcastHref(row.broadcast)"
              class="text-ink-blue-link hover:underline"
              @click.stop="(event) => openBroadcast(event, row.broadcast)"
            >
              {{ row.broadcast_title || row.broadcast }}
            </a>
            <template v-else-if="column.key === 'unsubscribed_at'">{{ formatTime(row.unsubscribed_at) }}</template>
            <a
              v-else-if="column.key === 'lead' && row.lead"
              :href="`/crm/leads/${encodeURIComponent(row.lead)}`"
              class="text-ink-blue-link hover:underline"
              @click.stop="(event) => openLead(event, row.lead)"
            >
              {{ row.lead_title || row.lead }}
            </a>
            <template v-else>{{ row[column.key] || '—' }}</template>
          </span>
        </div>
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
    doctype="Email Unsubscribe"
    :label="section.label"
    :current="quickFilters.map((f) => ({ fieldname: f.key, label: f.label }))"
    @saved="loadQuickFilters"
  />

  <Dialog v-model:open="adding.open" :title="__('Unsubscribe an address')" size="sm">
    <template #default>
      <div class="flex flex-col gap-2">
        <FormControl
          v-model="adding.email"
          type="email"
          :label="__('Email')"
          :placeholder="__('name@example.com')"
          :error="adding.error || undefined"
          @update:model-value="adding.error = ''"
          @keydown.enter.prevent="addUnsubscribe"
        />
        <span class="text-sm text-ink-gray-5">
          {{ __('No broadcast emails go to this address, and its leads and contacts are marked unsubscribed.') }}
        </span>
      </div>
    </template>
    <template #actions>
      <div class="flex justify-end gap-2">
        <Button :label="__('Cancel')" @click="adding.open = false" />
        <Button variant="solid" :label="__('Unsubscribe')" :loading="adding.busy" @click="addUnsubscribe" />
      </div>
    </template>
  </Dialog>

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
          {{ search ? __('Exports the {0} unsubscribes that match the filters.', [total]) : __('Exports all {0} unsubscribes.', [total]) }}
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
    <span class="text-base text-ink-gray-8">{{ __('{0} selected', [selected.size]) }}</span>
    <Button :label="__('Export')" @click="openExport" />
    <Button theme="red" :label="__('Delete')" :loading="deleting" @click="confirmDelete" />
    <Button variant="ghost" :aria-label="__('Clear selection')" @click="selected = new Set()">
      <LucideX class="size-4" />
    </Button>
  </div>
</template>

<script setup>
// Everyone who unsubscribed from email, newest first, with the broadcast they
// unsubscribed from. A row opens its record. Those allowed to delete
// unsubscribe records can select rows and delete them, which resubscribes
// the addresses.
import ColumnsMenu from '@/components/ColumnsMenu.vue'
import CustomizeQuickFilters from '@/components/CustomizeQuickFilters.vue'
import LucideRefreshCw from '~icons/lucide/refresh-cw'
import LayoutHeader from '@/components/LayoutHeader.vue'
import { globalStore } from '@/stores/global'
import { asFilter, inputType } from '@/utils/quickFilters.js'
import LucideDownload from '~icons/lucide/download'
import LucideEllipsis from '~icons/lucide/ellipsis'
import LucideListFilter from '~icons/lucide/list-filter'
import LucideUpload from '~icons/lucide/upload'
import LucideX from '~icons/lucide/x'
import LucidePlus from '~icons/lucide/plus'
import { Breadcrumbs, Checkbox, Dropdown, LoadingIndicator, Select, TextInput, call, dayjs, toast } from 'frappe-ui'
import { computed, h, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

defineProps({ section: { type: Object, required: true } })

const API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribes'
const PAGE = 50
const DELETE_API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.delete_unsubscribes'

const router = useRouter()
const rows = ref([])
const total = ref(null)
// Quick filters: CRM's settings for Email Unsubscribe once customized, else these
const DEFAULT_FILTERS = [
  { key: 'email', label: 'Email', type: 'text', options: [] },
  { key: 'source_broadcast', label: 'From broadcast', type: 'text', options: [] },
]
const ANY = '__any__'
const savedFilters = ref(null)
const quickFilters = computed(() => savedFilters.value || DEFAULT_FILTERS)
const quick = reactive({})

async function loadQuickFilters() {
  try {
    const res = await call('msuite_campaigns.crm_ext.get_list_quick_filters', { doctype: 'Email Unsubscribe' })
    savedFilters.value = res?.customized ? (res.filters || []).map(asFilter) : null
  } catch {
    savedFilters.value = null
  }
  for (const key of Object.keys(quick)) {
    if (!quickFilters.value.some((f) => f.key === key)) delete quick[key]
  }
}
loadQuickFilters()

function filterValue(filter) {
  const value = String(quick[filter.key] || '').trim()
  return value === ANY ? '' : value
}

// {fieldname: value} of the filters in use, as the API takes them
function filterValues() {
  return Object.fromEntries(quickFilters.value.map((f) => [f.key, filterValue(f)]).filter(([, v]) => v))
}

function clearFilters() {
  for (const f of quickFilters.value) quick[f.key] = ''
}

// What is filtered on, as one string: tells a stale response from the current one
const search = computed(() => JSON.stringify(filterValues()) === '{}' ? '' : JSON.stringify(filterValues()))

// The "⋯" menu, as on the other lists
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
// --- unsubscribe an address by hand ---
const adding = reactive({ open: false, email: '', error: '', busy: false })
function openAdd() {
  Object.assign(adding, { open: true, email: '', error: '', busy: false })
}
async function addUnsubscribe() {
  const email = adding.email.trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    adding.error = __('Enter a valid email address')
    return
  }
  adding.busy = true
  try {
    const res = await call('msuite_campaigns.broadcast.api.v1.unsubscribes.add_unsubscribe', { email })
    adding.open = false
    toast.success(__('{0} is unsubscribed', [email]))
    if (res?.name) router.push({ name: 'Unsubscribe', params: { docname: res.name } })
    else load()
  } catch (err) {
    adding.error = err.messages?.[0] || __('Could not unsubscribe {0}', [email])
  } finally {
    adding.busy = false
  }
}

function openLead(event, lead) {
  if (event.metaKey || event.ctrlKey) return
  event.preventDefault()
  router.push({ name: 'Lead', params: { leadId: lead } })
}

const menuOptions = computed(() => [
  {
    label: __('Import'),
    icon: () => h(LucideDownload, { class: 'size-4' }),
    onClick: () => router.push({ name: 'NewDataImport', params: { doctype: 'Email Unsubscribe' } }),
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

function exportRows() {
  const params = new URLSearchParams(
    exportingSelected()
      ? { file_format: exportFormat.value, names: JSON.stringify([...selected.value]) }
      : { file_format: exportFormat.value, filters: JSON.stringify(filterValues()) },
  )
  window.location.href = `/api/method/msuite_campaigns.broadcast.api.v1.unsubscribes.export_unsubscribes?${params}`
  exporting.value = false
}
const loading = ref(false)
const canDelete = ref(false)
const { $dialog } = globalStore()
const selected = ref(new Set())
const deleting = ref(false)

// Columns: what get_unsubscribes returns; the user's choice is kept in this browser
const ALL_COLUMNS = [
  { key: 'email', label: 'Email', width: '2fr' },
  { key: 'unsubscribed_at', label: 'Unsubscribed', width: '1.2fr' },
  { key: 'broadcast', label: 'From broadcast', width: '1.6fr' },
  { key: 'lead', label: 'Lead', width: '1.4fr' },
  { key: 'reference_doctype', label: 'Reference Document Type', width: '1.2fr' },
  { key: 'reference_name', label: 'Reference Name', width: '1.2fr' },
]
const DEFAULT_COLUMNS = ALL_COLUMNS.slice(0, 4)
const userMatch = document.cookie.match(/(?:^|; )user_id=([^;]*)/)
const COLUMNS_KEY = `msuite:columns:${userMatch ? decodeURIComponent(userMatch[1]) : 'Guest'}:Email Unsubscribe`

function savedColumns() {
  try {
    const keys = JSON.parse(localStorage.getItem(COLUMNS_KEY) || 'null')
    const cols = Array.isArray(keys) ? keys.map((k) => ALL_COLUMNS.find((c) => c.key === k)).filter(Boolean) : []
    return cols.length ? cols : null
  } catch {
    return null
  }
}

const columns = ref(savedColumns() || DEFAULT_COLUMNS)

function setColumns(next) {
  // a column's width and label come from ALL_COLUMNS, whatever the menu sent back
  columns.value = next.map((c) => ALL_COLUMNS.find((a) => a.key === c.key)).filter(Boolean)
  const keys = columns.value.map((c) => c.key)
  if (JSON.stringify(keys) === JSON.stringify(DEFAULT_COLUMNS.map((c) => c.key))) localStorage.removeItem(COLUMNS_KEY)
  else localStorage.setItem(COLUMNS_KEY, JSON.stringify(keys))
}

const grid = computed(() => ({
  gridTemplateColumns: [...(canDelete.value ? ['1rem'] : []), ...columns.value.map((c) => `minmax(0,${c.width})`)].join(' '),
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
  $dialog({
    title: __('Delete {0} unsubscribes?', [count]),
    message: __(
      'Broadcast emails will reach these addresses again: their email opt-outs on CRM Contacts and recipient lists are cleared too. This cannot be undone.',
    ),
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

async function deleteSelected() {
  deleting.value = true
  try {
    const res = await call(DELETE_API, { names: JSON.stringify([...selected.value]) })
    const failed = res?.failed || []
    if (res?.deleted?.length) toast.success(__('Deleted {0}', [res.deleted.length]))
    if (failed.length) {
      const emails = Object.fromEntries(rows.value.map((r) => [r.name, r.email]))
      toast.error(__('Not deleted: {0}', [failed.map((f) => `${emails[f.name] || f.name}: ${f.reason}`).join('; ')]))
    }
    selected.value = new Set(failed.map((f) => f.name))
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not delete'))
  } finally {
    deleting.value = false
    load()
  }
}

async function load(more = false) {
  loading.value = true
  const asked = search.value
  try {
    const res = await call(API, {
      filters: JSON.stringify(filterValues()),
      start: more ? rows.value.length : 0,
      length: PAGE,
    })
    if (asked !== search.value) return
    rows.value = more ? [...rows.value, ...(res?.rows || [])] : res?.rows || []
    total.value = res?.total || 0
    canDelete.value = Boolean(res?.can_delete)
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

function formatTime(value) {
  return value ? dayjs(value).format('D MMM YYYY, h:mm a') : '—'
}

function broadcastRoute(name) {
  return { name: 'Broadcast', params: { docname: name } }
}

function broadcastHref(name) {
  return router.resolve(broadcastRoute(name)).href
}

// A row opens its record; with a modifier key, in a new tab
function openRecord(event, docname) {
  const route = { name: 'Unsubscribe', params: { docname } }
  if (event.metaKey || event.ctrlKey) {
    window.open(router.resolve(route).href, '_blank')
    return
  }
  router.push(route)
}

function openBroadcast(event, name) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  router.push(broadcastRoute(name))
}
</script>
