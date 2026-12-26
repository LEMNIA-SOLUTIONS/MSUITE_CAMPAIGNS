<template>
  <Dialog v-model:open="open" :title="__('Export report')" size="sm">
    <template #default>
      <div class="flex flex-col gap-3">
        <FormControl v-if="channels.length > 1" v-model="filters.channel" type="select" :label="__('Channel')" :options="channelOptions" />
        <FormControl v-model="filters.status" type="select" :label="__('Status')" :options="statusOptions" />
        <FormControl v-model="filters.search" type="text" :label="__('Name or address')" :placeholder="__('Anyone')" />
        <p class="text-sm text-ink-gray-6" aria-live="polite">{{ summary }}</p>
      </div>
    </template>
    <template #actions>
      <div class="flex justify-end gap-2">
        <Button :label="__('Cancel')" @click="open = false" />
        <Button variant="solid" :label="__('Download')" :loading="downloading" :disabled="downloading || !count" @click="download" />
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// Picks which messages of a broadcast go in its CSV report, and downloads it.
import { Dialog, FormControl, call, toast } from 'frappe-ui'
import { computed, reactive, ref, watch } from 'vue'

const API = 'msuite_campaigns.broadcast.api.v1.broadcast.get_broadcast_recipients'
// "Everything": an empty value cannot be an option
const ALL = '__all__'

const COLUMNS = [
  ['recipient_name', 'Name'],
  ['address', 'Address'],
  ['channel', 'Channel'],
  ['status', 'Status'],
  ['sent_at', 'Sent at'],
  ['delivered_at', 'Delivered at'],
  ['opened_at', 'Opened at'],
  ['read_at', 'Read at'],
  ['clicked_at', 'Clicked at'],
  ['failure_label', 'Failure reason'],
  ['failure_reason', 'Failure details'],
]

// The numbers of the report. Email has no delivery receipt, and counts opens instead of reads.
const STATUSES = [
  { value: 'Sent' },
  { value: 'Delivered', email: false },
  { value: 'Opened', email: true },
  { value: 'Read', email: false },
  { value: 'Failed' },
  { value: 'Bounced' },
  { value: 'Unsubscribed' },
]

const props = defineProps({
  name: { type: String, required: true },
  title: { type: String, default: '' },
  // [{ value, label }]
  channels: { type: Array, required: true },
  // What the page shows now, { channel, status, search }: the filters start with it
  initial: { type: Object, default: () => ({}) },
})
const open = defineModel('open', { type: Boolean, default: false })

const filters = reactive({ channel: ALL, status: ALL, search: '' })
const channelOptions = computed(() => [{ label: __('All channels'), value: ALL }, ...props.channels])

const statusOptions = computed(() => {
  const chosen = filters.channel === ALL ? props.channels.map((c) => c.value) : [filters.channel]
  const fits = ({ email }) => email === undefined || chosen.some((channel) => (channel === 'Email') === email)
  return [{ label: __('Any status'), value: ALL }, ...STATUSES.filter(fits).map(({ value }) => ({ label: __(value), value }))]
})

const args = computed(() => ({
  name: props.name,
  channel: filters.channel === ALL ? '' : filters.channel,
  status: filters.status === ALL ? '' : filters.status,
  search: filters.search.trim(),
}))

// --- how many messages match ---
const count = ref(null) // null while counting
const failed = ref('')
const summary = computed(() => {
  if (failed.value) return failed.value
  if (count.value === null) return __('Counting…')
  if (!count.value) return __('No messages match these filters.')
  return count.value === 1 ? __('Exports 1 message.') : __('Exports {0} messages.', [count.value])
})

let timer = null
watch([open, args], ([isOpen], [wasOpen] = []) => {
  clearTimeout(timer)
  if (!isOpen) return
  if (!wasOpen) {
    filters.channel = props.initial.channel || ALL
    filters.status = props.initial.status || ALL
    filters.search = props.initial.search || ''
  }
  count.value = null
  failed.value = ''
  timer = setTimeout(countMatches, 300)
})

// The other channel may not have the chosen status
watch(statusOptions, (options) => {
  if (!options.some((option) => option.value === filters.status)) filters.status = ALL
})

async function countMatches() {
  const asked = args.value
  try {
    const res = await call(API, { ...asked, length: 1 })
    if (asked === args.value) count.value = res?.total || 0
  } catch (err) {
    if (asked === args.value) failed.value = err.messages?.[0] || __('Could not count the messages')
  }
}

// --- the file ---
const downloading = ref(false)

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

async function download() {
  downloading.value = true
  const { channel, status } = args.value
  try {
    const res = await call(API, { ...args.value, export: 1 })
    const lines = [
      COLUMNS.map(([, label]) => csvCell(__(label))).join(','),
      ...(res?.rows || []).map((row) => COLUMNS.map(([key]) => csvCell(row[key])).join(',')),
    ]
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' }))
    link.download = `${[props.title || props.name, channel, status, 'report'].filter(Boolean).join(' - ')}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
    if (res?.truncated) toast.warning(__('The report holds the first rows only; the list is too long for one file.'))
    open.value = false
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not export the report'))
  } finally {
    downloading.value = false
  }
}
</script>
