<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="[{ label: __('Templates') }]" />
    </template>
    <template v-if="kind?.canCreate" #right-header>
      <Button variant="solid" :label="__('New template')" @click="openNew(kind.key)">
        <template #prefix><LucidePlus class="size-4" /></template>
      </Button>
    </template>
  </LayoutHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <div class="flex flex-wrap items-center gap-2 px-5 py-3">
      <!-- one tab per kind the user may read -->
      <div class="flex rounded-md bg-surface-gray-2 p-0.5" role="tablist">
        <button
          v-for="kind in kinds"
          :key="kind.key"
          type="button"
          role="tab"
          :aria-selected="kind.key === active"
          class="rounded px-3 py-1 text-sm"
          :class="kind.key === active ? 'bg-surface-base text-ink-gray-9 shadow-sm' : 'text-ink-gray-6 hover:text-ink-gray-8'"
          @click="setKind(kind.key)"
        >
          {{ __(kind.label) }}
        </button>
      </div>
      <div class="w-64 shrink-0">
        <TextInput v-model="search" type="text" :placeholder="__('Search by name')" @update:model-value="onSearch">
          <template #prefix><LucideSearch class="size-4 text-ink-gray-5" /></template>
        </TextInput>
      </div>
      <span class="ml-auto text-sm text-ink-gray-5">
        {{ total === null ? '' : __('{0} templates', [total]) }}
      </span>
      <Button :aria-label="__('Reload')" :title="__('Reload')" :loading="loading" @click="load()">
        <LucideRefreshCw v-if="!loading" class="size-4" />
      </Button>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
      <div v-if="!kind" class="py-20 text-center text-base text-ink-gray-5">
        {{ checking ? '' : __('You do not have access to any templates.') }}
      </div>
      <div v-else-if="loading && !rows.length" class="flex justify-center py-16 text-ink-gray-5">
        <LoadingIndicator class="size-5" />
      </div>
      <ErrorMessage v-else-if="error" :message="error" />
      <div v-else-if="!rows.length" class="flex flex-col items-center gap-3 py-20 text-center">
        <span class="text-base font-medium text-ink-gray-8">
          {{ search ? __('No template matches "{0}"', [search]) : __(kind.empty) }}
        </span>
        <span v-if="!search" class="text-sm text-ink-gray-6">{{ __(kind.emptyHint) }}</span>
        <Button v-if="!search && kind.canCreate" variant="solid" :label="__(kind.newLabel)" @click="openNew(kind.key)">
          <template #prefix><LucidePlus class="size-4" /></template>
        </Button>
      </div>
      <div v-else class="msuite-table overflow-hidden rounded-lg border border-outline-gray-2">
        <div
          class="grid items-center gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6"
          :style="grid"
        >
          <Checkbox
            v-if="canDelete"
            :model-value="allSelected"
            :indeterminate="selected.size > 0 && !allSelected"
            :aria-label="__('Select all')"
            @update:model-value="toggleAll"
          />
          <span v-for="column in kind.columns" :key="column.key" class="truncate">{{ __(column.label) }}</span>
        </div>
        <div
          v-for="row in rows"
          :key="row.name"
          class="relative grid items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1"
          :style="grid"
        >
          <Checkbox
            v-if="canDelete"
            class="row-check"
            :model-value="selected.has(row.name)"
            :aria-label="__('Select {0}', [labelOf(row)])"
            @update:model-value="toggle(row)"
          />
          <template v-for="(column, idx) in kind.columns" :key="column.key">
            <a
              v-if="idx === 0"
              :href="href(row.name)"
              class="row-link truncate font-medium text-ink-gray-9"
              @click="(event) => open(event, row.name)"
            >
              {{ row[column.key] || '—' }}
            </a>
            <!-- a template is enabled and disabled right here -->
            <div v-else-if="column.type === 'status' && canSwitch" class="row-status">
              <Dropdown :options="statusOptions(row)">
                <button type="button" :aria-label="__('Status of {0}: {1}', [labelOf(row), __(templateStatus(row[column.key]).label)])">
                  <Badge variant="subtle" :theme="templateStatus(row[column.key]).theme" :label="__(templateStatus(row[column.key]).label)">
                    <template #suffix><LucideChevronDown class="size-3" /></template>
                  </Badge>
                </button>
              </Dropdown>
            </div>
            <span v-else class="truncate">
              <Badge
                v-if="column.type === 'status'"
                variant="subtle"
                :theme="templateStatus(row[column.key]).theme"
                :label="__(templateStatus(row[column.key]).label)"
              />
              <template v-else-if="column.type === 'datetime'">{{ formatTime(row[column.key]) }}</template>
              <template v-else>{{ __(column.words?.[row[column.key]] || row[column.key] || '—') }}</template>
            </span>
          </template>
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

  <!-- the bar CRM's own lists show when rows are selected -->
  <div
    v-if="selected.size"
    class="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-outline-gray-2 bg-surface-modal px-4 py-2 shadow-xl"
  >
    <span class="text-base text-ink-gray-8">{{ __('{0} selected', [selected.size]) }}</span>
    <Button theme="red" :label="__('Delete')" :loading="deleting" @click="deleteSelected" />
    <Button variant="ghost" :aria-label="__('Clear selection')" @click="selected = new Map()"><LucideX class="size-4" /></Button>
  </div>
</template>

<script setup>
// The Templates page: Email and WhatsApp templates, one tab each. "New template"
// makes one of the open tab's kind. A row opens its record page; so does "new". A click
// on the status of a row enables or disables it, and selected rows can be deleted, as on the other lists.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { confirmDeleteTemplates, setTemplateEnabled } from '@/utils/templateActions.js'
import { templateStatus } from '@/utils/templateStatus.js'
import { Badge, Breadcrumbs, Checkbox, Dropdown, LoadingIndicator, call, dayjs } from 'frappe-ui'
import { computed, h, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import LucideCheck from '~icons/lucide/check'
import LucideChevronDown from '~icons/lucide/chevron-down'
import LucidePlus from '~icons/lucide/plus'
import LucideRefreshCw from '~icons/lucide/refresh-cw'
import LucideSearch from '~icons/lucide/search'
import LucideX from '~icons/lucide/x'

defineProps({ section: { type: Object, required: true } })

const PAGE_SIZE = 50
const KINDS = [
  {
    key: 'email',
    label: 'Email',
    doctype: 'Email Template',
    route: 'Email Template',
    newLabel: 'New email template',
    empty: 'No email templates yet',
    emptyHint: 'Write an email once, then use it in any broadcast.',
    searchField: 'name',
    fields: ['name', 'subject', 'enabled', 'modified'],
    columns: [
      { key: 'name', label: 'Name', width: '2fr' },
      { key: 'subject', label: 'Subject', width: '2.5fr' },
      { key: 'state', label: 'Status', width: '1fr', type: 'status' },
      { key: 'modified', label: 'Last modified', width: '1.4fr', type: 'datetime' },
    ],
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    doctype: 'WhatsApp Templates',
    route: 'WhatsApp Template',
    newLabel: 'New WhatsApp template',
    empty: 'No WhatsApp templates yet',
    emptyHint: 'Write a message, send it for approval, then use it in any broadcast.',
    searchField: 'template_name',
    fields: ['name', 'template_name', 'template', 'category', 'status', 'id', 'msuite_disabled', 'modified'],
    columns: [
      { key: 'template_name', label: 'Name', width: '2fr' },
      { key: 'template', label: 'Message', width: '3fr' },
      { key: 'category', label: 'Used for', width: '1fr', words: { MARKETING: 'Promotion', UTILITY: 'Update', AUTHENTICATION: 'Login code' } },
      { key: 'state', label: 'Status', width: '1.2fr', type: 'status' },
      { key: 'modified', label: 'Last modified', width: '1.4fr', type: 'datetime' },
    ],
  },
]

const router = useRouter()
const access = reactive({}) // kind key -> { read, create, write, delete }
const checking = ref(true)
const active = ref(KINDS.find((k) => k.key === router.currentRoute.value.query.kind)?.key || 'email')
const rows = ref([])
const total = ref(null)
const loading = ref(false)
const error = ref('')
const search = ref('')

const kinds = computed(() =>
  KINDS.filter((k) => access[k.key]?.read).map((k) => ({ ...k, canCreate: access[k.key].create })),
)
const kind = computed(() => kinds.value.find((k) => k.key === active.value) || kinds.value[0] || null)
const grid = computed(() => ({
  gridTemplateColumns: [...(canDelete.value ? ['1rem'] : []), ...(kind.value?.columns || []).map((c) => c.width)].join(' '),
}))

// Which kinds the user may read and create: a kind whose app is missing is left out
async function checkAccess() {
  await Promise.all(
    KINDS.map(async (k) => {
      const may = async (type) => {
        const res = await call('frappe.client.has_permission', { doctype: k.doctype, docname: '', perm_type: type }).catch(() => null)
        return [type, Boolean(res?.has_permission)]
      }
      access[k.key] = Object.fromEntries(await Promise.all(['read', 'create', 'write', 'delete'].map(may)))
    }),
  )
  checking.value = false
  if (kind.value) {
    active.value = kind.value.key
    load()
  }
}
checkAccess()

let requestId = 0
async function load(more = false) {
  const current = kind.value
  if (!current) return
  const id = ++requestId
  loading.value = true
  error.value = ''
  const filters = search.value.trim() ? [[current.searchField, 'like', `%${search.value.trim()}%`]] : []
  try {
    const [list, count] = await Promise.all([
      call('frappe.client.get_list', {
        doctype: current.doctype,
        fields: current.fields,
        filters,
        order_by: 'modified desc',
        limit_start: more ? rows.value.length : 0,
        limit_page_length: PAGE_SIZE,
      }),
      call('frappe.client.get_count', { doctype: current.doctype, filters }),
    ])
    if (id !== requestId) return
    const shaped = list.map((row) => ({ ...row, state: isEnabled(row) ? row.status || 'Enabled' : 'Disabled' }))
    rows.value = more ? [...rows.value, ...shaped] : shaped
    total.value = count
  } catch (err) {
    if (id !== requestId) return
    error.value = err.messages?.[0] || __('Could not load the templates')
  } finally {
    if (id === requestId) loading.value = false
  }
}

// An email template has "enabled". The status of a WhatsApp one is Meta's, so it has its own switch
function isEnabled(row) {
  return 'enabled' in row ? Boolean(row.enabled) : !row.msuite_disabled
}

const labelOf = (row) => row.template_name || row.name
const asTemplate = (row) => ({ doctype: kind.value.doctype, name: row.name, label: labelOf(row), onMeta: Boolean(row.id) })

// Display only: the server checks each change
const canSwitch = computed(() => Boolean(access[kind.value?.key]?.write))
const canDelete = computed(() => Boolean(access[kind.value?.key]?.delete))

async function setEnabled(row, enabled) {
  if (await setTemplateEnabled(asTemplate(row), enabled)) load()
}

// The two choices of a status; the current one has the tick
function statusOptions(row) {
  return [true, false].map((choice) => ({
    label: choice ? __('Enabled') : __('Disabled'),
    icon: isEnabled(row) === choice ? LucideCheck : NoIcon,
    onClick: () => isEnabled(row) !== choice && setEnabled(row, choice),
  }))
}
const NoIcon = () => h('span', { class: 'size-4' })

// --- selected rows ---
const selected = ref(new Map()) // name -> template, see asTemplate
const deleting = ref(false)
const allSelected = computed(() => rows.value.length > 0 && rows.value.every((row) => selected.value.has(row.name)))

function toggle(row) {
  const next = new Map(selected.value)
  if (!next.delete(row.name)) next.set(row.name, asTemplate(row))
  selected.value = next
}

function toggleAll() {
  selected.value = allSelected.value ? new Map() : new Map(rows.value.map((row) => [row.name, asTemplate(row)]))
}

function deleteSelected() {
  confirmDeleteTemplates(
    [...selected.value.values()],
    (kept) => {
      deleting.value = false
      // those that could not go stay selected, so they can be dealt with
      selected.value = new Map([...selected.value].filter(([name]) => kept.includes(name)))
      load()
    },
    () => (deleting.value = true),
  )
}

let searchTimer = null
function onSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => load(), 300)
}

function setKind(key) {
  if (key === active.value) return
  active.value = key
  selected.value = new Map()
  rows.value = []
  total.value = null
  router.replace({ name: 'Templates', query: { kind: key } }).catch(() => {})
  load()
}

function routeTo(key, docname) {
  return { name: KINDS.find((k) => k.key === key).route, params: { docname } }
}

function href(name) {
  return router.resolve(routeTo(kind.value.key, name)).href
}

function open(event, name) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  router.push(routeTo(kind.value.key, name))
}

function openNew(key) {
  router.push(routeTo(key, 'new'))
}

function formatTime(value) {
  return value ? dayjs(value).format('D MMM YYYY, h:mm a') : '—'
}
</script>

<style scoped>
/* The link covers its whole row; the buttons lie over it, as a link cannot hold a button */
.row-link::after {
  content: '';
  position: absolute;
  inset: 0;
}
.row-check,
.row-status {
  position: relative;
  z-index: 1;
  justify-self: start;
}
</style>
