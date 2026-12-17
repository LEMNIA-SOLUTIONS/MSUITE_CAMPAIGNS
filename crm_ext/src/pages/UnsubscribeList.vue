<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="[{ label: __(section.label) }]" />
    </template>
  </LayoutHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <!-- quick filters, as on the other lists -->
    <div class="flex flex-wrap items-center gap-2 px-5 py-3">
      <div class="w-56 shrink-0">
        <TextInput v-model="emailFilter" :placeholder="__('Email')" />
      </div>
      <div class="w-56 shrink-0">
        <TextInput v-model="broadcastFilter" :placeholder="__('From broadcast')" />
      </div>
      <Button v-if="search" variant="ghost" :label="__('Clear')" @click="emailFilter = broadcastFilter = ''" />
      <span class="ml-auto text-sm text-ink-gray-5">
        {{ total === null ? '' : __('{0} unsubscribed', [total]) }}
      </span>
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
          <input
            v-if="canDelete"
            type="checkbox"
            class="size-3.5 cursor-pointer rounded-1"
            :checked="allSelected"
            :indeterminate="someSelected && !allSelected"
            :aria-label="__('Select all')"
            @change="toggleAll"
          />
          <span>{{ __('Email') }}</span>
          <span>{{ __('Unsubscribed') }}</span>
          <span>{{ __('From broadcast') }}</span>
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
            <input
              type="checkbox"
              class="pointer-events-none size-3.5 rounded-1"
              :checked="selected.has(row.name)"
              :aria-label="__('Select')"
              tabindex="-1"
            />
          </span>
          <span class="truncate font-medium text-ink-gray-9" :title="row.email">{{ row.email }}</span>
          <span class="truncate">{{ formatTime(row.unsubscribed_at) }}</span>
          <span class="truncate">
            <a
              v-if="row.broadcast"
              :href="broadcastHref(row.broadcast)"
              class="text-ink-blue-link hover:underline"
              @click.stop="(event) => openBroadcast(event, row.broadcast)"
            >
              {{ row.broadcast_title || row.broadcast }}
            </a>
            <template v-else>—</template>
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

  <!-- the bar CRM's own lists show when rows are selected -->
  <div
    v-if="selected.size"
    class="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-outline-gray-2 bg-surface-modal px-4 py-2 shadow-xl"
  >
    <span class="text-base text-ink-gray-8">{{ __('{0} selected', [selected.size]) }}</span>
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
import LayoutHeader from '@/components/LayoutHeader.vue'
import { globalStore } from '@/stores/global'
import LucideX from '~icons/lucide/x'
import { Breadcrumbs, LoadingIndicator, TextInput, call, dayjs, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

defineProps({ section: { type: Object, required: true } })

const API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribes'
const PAGE = 50
const DELETE_API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.delete_unsubscribes'

const router = useRouter()
const rows = ref([])
const total = ref(null)
const emailFilter = ref('')
const broadcastFilter = ref('')
// What is filtered on, as one string: tells a stale response from the current one
const search = computed(() => [emailFilter.value.trim(), broadcastFilter.value.trim()].filter(Boolean).join('|'))
const loading = ref(false)
const canDelete = ref(false)
const { $dialog } = globalStore()
const selected = ref(new Set())
const deleting = ref(false)

const grid = computed(() => ({
  gridTemplateColumns: `${canDelete.value ? '1rem ' : ''}minmax(0,2fr) minmax(0,1.2fr) minmax(0,1.6fr)`,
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
      search: emailFilter.value.trim(),
      broadcast: broadcastFilter.value.trim(),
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
