<template>
  <Dialog v-model:open="open" :title="__('Flow Responses')" size="2xl">
    <template #default>
      <div v-if="loading" class="flex justify-center py-10 text-ink-gray-5"><LoadingIndicator class="size-5" /></div>
      <ErrorMessage v-else-if="error" :message="error" />
      <p v-else-if="!rows.length" class="py-6 text-center text-base text-ink-gray-6">
        {{ __('No responses yet. They show here when someone is sent a flow and completes it.') }}
      </p>
      <div v-else class="flex flex-col gap-2">
        <p v-if="rows.length === LIMIT" class="text-sm text-ink-gray-6">{{ __('The newest {0}.', [LIMIT]) }}</p>
        <ul class="msuite-responses overflow-y-auto rounded-lg border border-outline-gray-2">
          <li v-for="row in rows" :key="row.name" class="border-b border-outline-gray-1 last:border-b-0">
            <button type="button" class="flex w-full items-center gap-3 px-3 py-2.5 text-left text-base hover:bg-surface-gray-1" :aria-expanded="shown === row.name" @click="toggle(row.name)">
              <span class="min-w-0 flex-1 truncate text-ink-gray-9">{{ row.contact_name || row.contact_phone || __('Unknown contact') }}<span v-if="!flow" class="text-ink-gray-5"> · {{ row.flow_name_snapshot || row.flow }}</span></span>
              <span class="text-sm text-ink-gray-5">{{ formatTime(row.completed_at || row.sent_at) }}</span>
              <Badge variant="subtle" :theme="stateOf(row).theme" :label="stateOf(row).label" />
            </button>
            <div v-if="shown === row.name" class="flex flex-col gap-1.5 bg-surface-gray-1 px-3 py-2.5 text-sm">
              <span v-if="row.send_error" class="break-words text-ink-red-7">{{ row.send_error }}</span>
              <LoadingIndicator v-else-if="!answers[row.name]" class="size-4 text-ink-gray-5" />
              <span v-else-if="!answers[row.name].length" class="text-ink-gray-6">{{ __('No answers.') }}</span>
              <div v-for="answer in answers[row.name]" :key="answer.name" class="flex gap-3">
                <span class="w-2/5 shrink-0 text-ink-gray-6">{{ answer.field_label || answer.field_name }}</span>
                <span class="min-w-0 break-words text-ink-gray-9">{{ answer.display_value || answer.value || '—' }}</span>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// Who was sent a WhatsApp Flow, and what each person answered.
import { Badge, Dialog, ErrorMessage, LoadingIndicator, call, dayjs, toast } from 'frappe-ui'
import { reactive, ref, watch } from 'vue'

// Without a flow: the responses to all of them
const props = defineProps({ flow: { type: String, default: '' } })
const open = defineModel('open', { type: Boolean, default: false })

const API = 'msuite_whatsapp.api.v1.app.crud'
const LIMIT = 100
const rows = ref([])
const answers = reactive({}) // response name -> its answers, once asked for
const shown = ref('')
const loading = ref(false)
const error = ref('')

watch(open, async (isOpen) => {
  if (!isOpen) return
  loading.value = true
  error.value = ''
  shown.value = ''
  for (const name of Object.keys(answers)) delete answers[name]
  try {
    rows.value = await call(`${API}.list_flow_responses`, { flow: props.flow, limit: LIMIT })
  } catch (err) {
    error.value = err.messages?.[0] || __('Could not load the responses')
  } finally {
    loading.value = false
  }
})

function stateOf(row) {
  if (row.status === 'Completed') return { label: __('Completed'), theme: 'green' }
  return row.send_error ? { label: __('Failed'), theme: 'red' } : { label: __('Awaiting reply'), theme: 'orange' }
}

async function toggle(name) {
  shown.value = shown.value === name ? '' : name
  if (!shown.value || answers[name]) return
  try {
    answers[name] = (await call(`${API}.get_flow_response`, { name })).fields || []
  } catch (err) {
    shown.value = ''
    toast.error(err.messages?.[0] || __('Could not load the answers'))
  }
}

const formatTime = (value) => (value ? dayjs(value).format('D MMM YYYY, h:mm a') : '')
</script>

<style scoped>
.msuite-responses {
  max-height: 60vh;
}
</style>
