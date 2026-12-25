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
      <div v-else class="overflow-hidden rounded-lg border border-outline-gray-2">
        <div
          class="grid items-center gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6"
          :style="grid"
        >
          <span v-for="column in kind.columns" :key="column.key" class="truncate">{{ __(column.label) }}</span>
        </div>
        <a
          v-for="row in rows"
          :key="row.name"
          :href="href(row.name)"
          :target="opensInDesk ? '_blank' : undefined"
          class="grid items-center gap-3 border-b border-outline-gray-1 px-4 py-2.5 text-base text-ink-gray-8 last:border-b-0 hover:bg-surface-gray-1"
          :style="grid"
          @click="(event) => open(event, row.name)"
        >
          <span
            v-for="(column, idx) in kind.columns"
            :key="column.key"
            class="truncate"
            :class="idx === 0 && 'font-medium text-ink-gray-9'"
          >
            <Badge
              v-if="column.type === 'status'"
              variant="subtle"
              :theme="templateStatus(row[column.key]).theme"
              :label="__(templateStatus(row[column.key]).label)"
            />
            <template v-else-if="column.type === 'datetime'">{{ formatTime(row[column.key]) }}</template>
            <template v-else>{{ __(column.words?.[row[column.key]] || row[column.key] || '—') }}</template>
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
</template>

<script setup>
// The Templates page: Email and WhatsApp templates, one tab each. "New template"
// makes one of the open tab's kind. A row opens its record page; so does "new".
// Without MSuite's editor on this site, a WhatsApp template opens in Desk, in a new tab.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { campaignsAccess } from '@/stores/access.js'
import { deskTemplateUrl } from '@/utils/deskTemplate.js'
import { templateStatus } from '@/utils/templateStatus.js'
import { Badge, Breadcrumbs, LoadingIndicator, call, dayjs } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import LucidePlus from '~icons/lucide/plus'
import LucideRefreshCw from '~icons/lucide/refresh-cw'
import LucideSearch from '~icons/lucide/search'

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
    fields: ['name', 'template_name', 'template', 'category', 'status', 'modified'],
    columns: [
      { key: 'template_name', label: 'Name', width: '2fr' },
      { key: 'template', label: 'Message', width: '3fr' },
      { key: 'category', label: 'Used for', width: '1fr', words: { MARKETING: 'Promotion', UTILITY: 'Update', AUTHENTICATION: 'Login code' } },
      { key: 'status', label: 'Status', width: '1.2fr', type: 'status' },
      { key: 'modified', label: 'Last modified', width: '1.4fr', type: 'datetime' },
    ],
  },
]

const router = useRouter()
const access = reactive({}) // kind key -> { read, create }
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
const opensInDesk = computed(() => kind.value?.key === 'whatsapp' && !campaignsAccess.hasMsuiteFrontend)
const grid = computed(() => ({ gridTemplateColumns: (kind.value?.columns || []).map((c) => c.width).join(' ') }))

// Which kinds the user may read and create: a kind whose app is missing is left out
async function checkAccess() {
  await Promise.all(
    KINDS.map(async (k) => {
      try {
        const [read, create] = await Promise.all([
          call('frappe.client.has_permission', { doctype: k.doctype, docname: '', perm_type: 'read' }).catch(() => null),
          call('frappe.client.has_permission', { doctype: k.doctype, docname: '', perm_type: 'create' }).catch(() => null),
        ])
        access[k.key] = { read: Boolean(read?.has_permission), create: Boolean(create?.has_permission) }
      } catch {
        access[k.key] = { read: false, create: false }
      }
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
    const shaped = list.map((row) => ({ ...row, state: 'enabled' in row ? (row.enabled ? 'Enabled' : 'Disabled') : undefined }))
    rows.value = more ? [...rows.value, ...shaped] : shaped
    total.value = count
  } catch (err) {
    if (id !== requestId) return
    error.value = err.messages?.[0] || __('Could not load the templates')
  } finally {
    if (id === requestId) loading.value = false
  }
}

let searchTimer = null
function onSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => load(), 300)
}

function setKind(key) {
  if (key === active.value) return
  active.value = key
  rows.value = []
  total.value = null
  router.replace({ name: 'Templates', query: { kind: key } }).catch(() => {})
  load()
}

function routeTo(key, docname) {
  return { name: KINDS.find((k) => k.key === key).route, params: { docname } }
}

function href(name) {
  if (opensInDesk.value) return deskTemplateUrl(name)
  return router.resolve(routeTo(kind.value.key, name)).href
}

function open(event, name) {
  if (opensInDesk.value) return // the link does it
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  router.push(routeTo(kind.value.key, name))
}

function openNew(key) {
  if (opensInDesk.value) return window.open(deskTemplateUrl('new'), '_blank', 'noopener')
  router.push(routeTo(key, 'new'))
}

function formatTime(value) {
  return value ? dayjs(value).format('D MMM YYYY, h:mm a') : '—'
}
</script>
