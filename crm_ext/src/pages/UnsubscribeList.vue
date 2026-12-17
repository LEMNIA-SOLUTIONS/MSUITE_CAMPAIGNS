<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="[{ label: __(section.label) }]" />
    </template>
  </LayoutHeader>

  <div class="flex min-h-0 flex-1 flex-col">
    <div class="flex items-center gap-2 px-5 py-3">
      <TextInput v-model="search" class="w-72" :placeholder="__('Search email')">
        <template #prefix><LucideSearch class="size-4 text-ink-gray-5" /></template>
      </TextInput>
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
          {{ search ? __('Nothing matches your search') : __('No one has unsubscribed yet') }}
        </span>
        <span v-if="!search" class="text-sm text-ink-gray-5">
          {{ __('People who click Unsubscribe in a broadcast email show here.') }}
        </span>
      </div>
      <div v-else class="overflow-hidden rounded-lg border border-outline-gray-2">
        <div
          class="grid gap-3 border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-2 text-sm text-ink-gray-6"
          :style="GRID"
        >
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
          :style="GRID"
          @click="(event) => openRecord(event, row.name)"
          @keydown.enter="(event) => openRecord(event, row.name)"
        >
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
</template>

<script setup>
// Everyone who unsubscribed from email, newest first, with the broadcast they
// unsubscribed from. A row opens its record. Read-only: resubscribing stays
// with consent admins.
import LayoutHeader from '@/components/LayoutHeader.vue'
import LucideSearch from '~icons/lucide/search'
import { Breadcrumbs, LoadingIndicator, TextInput, call, dayjs, toast } from 'frappe-ui'
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

defineProps({ section: { type: Object, required: true } })

const API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribes'
const PAGE = 50
const GRID = { gridTemplateColumns: 'minmax(0,2fr) minmax(0,1.2fr) minmax(0,1.6fr)' }

const router = useRouter()
const rows = ref([])
const total = ref(null)
const search = ref('')
const loading = ref(false)

async function load(more = false) {
  loading.value = true
  const asked = search.value
  try {
    const res = await call(API, {
      search: asked.trim(),
      start: more ? rows.value.length : 0,
      length: PAGE,
    })
    if (asked !== search.value) return
    rows.value = more ? [...rows.value, ...(res?.rows || [])] : res?.rows || []
    total.value = res?.total || 0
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
