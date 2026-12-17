<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="breadcrumbs" />
    </template>
  </LayoutHeader>

  <div class="min-h-0 flex-1 overflow-y-auto p-5">
    <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
      <LoadingIndicator class="size-5" />
    </div>
    <ErrorMessage v-else-if="error" :message="error" />
    <div v-else-if="record" class="max-w-2xl rounded-xl border border-outline-gray-2">
      <div class="border-b border-outline-gray-2 px-5 py-3.5">
        <span class="text-base font-semibold text-ink-gray-9">{{ record.email }}</span>
      </div>
      <dl class="px-5 py-2">
        <div
          v-for="item in items"
          :key="item.label"
          class="flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
        >
          <dt class="shrink-0 text-ink-gray-6">{{ item.label }}</dt>
          <dd class="min-w-0 truncate text-right text-ink-gray-9">
            <a
              v-if="item.broadcast"
              :href="broadcastHref(item.broadcast)"
              class="text-ink-blue-link hover:underline"
              @click="(event) => openBroadcast(event, item.broadcast)"
            >
              {{ item.value }}
            </a>
            <!-- read-only, like the rest of the record -->
            <label v-else-if="'checkbox' in item" class="inline-flex items-center gap-2">
              <span class="text-ink-gray-6">{{ item.value }}</span>
              <input type="checkbox" class="size-4 rounded" :checked="item.checkbox" disabled />
            </label>
            <template v-else>{{ item.value }}</template>
          </dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<script setup>
// One unsubscribe record: the address, when it opted out and where from.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { Breadcrumbs, LoadingIndicator, call, dayjs } from 'frappe-ui'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({ docname: { type: String, required: true } })

const API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribe'

const router = useRouter()
const record = ref(null)
const loading = ref(true)
const error = ref('')

const breadcrumbs = computed(() => [
  { label: __('Unsubscribes'), route: { name: 'Unsubscribes' } },
  { label: record.value?.email || props.docname, route: { name: 'Unsubscribe', params: { docname: props.docname } } },
])

const items = computed(() => {
  const r = record.value
  if (!r) return []
  const broadcastLabel = r.broadcast_title ? `${r.broadcast_title} (${r.source_broadcast})` : r.source_broadcast
  const list = [
    { label: __('Email'), value: r.email },
    {
      label: __('Global Unsubscribe'),
      checkbox: Boolean(r.global_unsubscribe),
      value: r.global_unsubscribe ? __('All broadcast emails') : __('Only this document'),
    },
    { label: __('Unsubscribed at'), value: r.unsubscribed_at ? dayjs(r.unsubscribed_at).format('D MMM YYYY, h:mm a') : '—' },
    { label: __('Source broadcast'), value: broadcastLabel || '—', broadcast: r.source_broadcast },
    { label: __('Reference document type'), value: r.reference_doctype || '—' },
    {
      label: __('Reference name'),
      value: r.reference_name || '—',
      broadcast: r.reference_doctype === 'Broadcast' ? r.reference_name : null,
    },
  ]
  if (r.source_campaign) list.push({ label: __('Source campaign'), value: r.source_campaign })
  return list
})

async function load() {
  try {
    record.value = await call(API, { name: props.docname })
  } catch (err) {
    error.value = err.messages?.[0] || __('Could not load this record')
  } finally {
    loading.value = false
  }
}
load()

function broadcastRoute(name) {
  return { name: 'Broadcast', params: { docname: name } }
}

function broadcastHref(name) {
  return router.resolve(broadcastRoute(name)).href
}

function openBroadcast(event, name) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  router.push(broadcastRoute(name))
}
</script>
