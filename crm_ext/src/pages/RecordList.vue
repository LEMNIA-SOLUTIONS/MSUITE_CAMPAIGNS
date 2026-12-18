<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="[{ label: __(section.label) }]" />
    </template>
    <template #right-header>
      <Button variant="solid" :label="__('Create')" @click="open('new')">
        <template #prefix><LucidePlus class="size-4" /></template>
      </Button>
    </template>
  </LayoutHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <div class="flex items-center gap-2 px-5 py-3">
      <TextInput v-model="search" class="w-72" :placeholder="__('Search')">
        <template #prefix><LucideSearch class="size-4 text-ink-gray-5" /></template>
      </TextInput>
      <span class="ml-auto text-sm text-ink-gray-5">
        {{ total === null ? '' : __('{0} records', [total]) }}
      </span>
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
          {{ search ? __('Nothing matches your search') : __('No {0} yet', [__(section.label).toLowerCase()]) }}
        </span>
        <Button v-if="!search" :label="__('Create')" @click="open('new')">
          <template #prefix><LucidePlus class="size-4" /></template>
        </Button>
      </div>
      <div v-else class="overflow-hidden rounded-lg border border-outline-gray-2">
        <div
          class="grid gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6"
          :style="gridStyle"
        >
          <span v-for="column in section.columns" :key="column.key" class="truncate">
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
          <span
            v-for="(column, idx) in section.columns"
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
</template>

<script setup>
// The list page of one added DocType: search, the main columns, newest first,
// and a Create button. A row opens the record page.
import LayoutHeader from '@/components/LayoutHeader.vue'
import LucidePlus from '~icons/lucide/plus'
import LucideSearch from '~icons/lucide/search'
import { Badge, Breadcrumbs, LoadingIndicator, TextInput, call, dayjs, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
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
const total = ref(null)
const search = ref('')
const loading = ref(false)

const gridStyle = computed(() => ({
  gridTemplateColumns: props.section.columns.map((c) => `minmax(0,${c.width})`).join(' '),
}))

// Search matches the record's title field.
function filters() {
  const text = search.value.trim()
  return text ? [[props.section.searchField, 'like', `%${text}%`]] : []
}

async function load(more = false) {
  loading.value = true
  const asked = search.value
  try {
    const args = {
      doctype: props.section.doctype,
      fields: ['name', ...props.section.columns.map((c) => c.key)],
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
  if (column.type === 'datetime') return dayjs(value).format('D MMM YYYY, h:mm a')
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
