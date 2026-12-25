<template>
  <Dialog v-model:open="open" :title="__('Personalise')" size="md">
    <template #default>
      <div class="flex flex-col gap-4">
        <FormControl
          v-model="doctype"
          type="select"
          :label="__('DocType')"
          :options="withCurrent(SOURCES, doctype)"
          :description="__('The record each person\'s values come from.')"
        />
        <TextInput v-model="search" type="text" :placeholder="__('Search fields')" :aria-label="__('Search fields')" />
        <div class="overflow-y-auto" style="height: 18rem">
          <p v-if="error" class="py-6 text-center text-sm text-ink-gray-6">{{ error }}</p>
          <template v-for="group in groups" :key="group.label">
            <p class="px-2 pb-1 pt-2 text-sm text-ink-gray-5">{{ group.label }}</p>
            <button
              v-for="item in group.items"
              :key="item.value"
              type="button"
              class="flex w-full items-center justify-between gap-3 rounded px-2 py-1.5 text-left text-base text-ink-gray-8 hover:bg-surface-gray-2 focus-visible:bg-surface-gray-2 focus-visible:outline-none"
              @click="pick(item)"
            >
              <span class="truncate">{{ item.label }}</span>
              <span class="shrink-0 text-sm text-ink-gray-5">{{ item.value }}</span>
            </button>
          </template>
          <div v-if="loading" class="flex justify-center py-6 text-ink-gray-5"><LoadingIndicator class="size-4" /></div>
          <p v-else-if="!groups.length && !error" class="py-6 text-center text-sm text-ink-gray-6">{{ __('No field matches "{0}"', [search]) }}</p>
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// Picks a variable for an email: what every broadcast knows about a recipient, or
// a field of the chosen DocType. A broadcast fills {{ fieldname }} from that record.
import { RECIPIENT_FIELDS as RECIPIENT } from '@/utils/emailVariables.js'
import { SOURCES, withCurrent } from '@/utils/templateVariables.js'
import { LoadingIndicator } from 'frappe-ui'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  // [{ label, value }] of the DocType's fields
  fields: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
})
const open = defineModel('open', { type: Boolean, default: false })
const doctype = defineModel('doctype', { type: String, default: '' })
const emit = defineEmits(['pick'])

const search = ref('')
watch(open, () => (search.value = ''))

const groups = computed(() => {
  const words = search.value.trim().toLowerCase()
  const matches = (item) => !words || `${item.label} ${item.value}`.toLowerCase().includes(words)
  const recipient = RECIPIENT.map((item) => ({ ...item, label: __(item.label) }))
  // the recipient's own first name wins over the record's
  const fields = props.fields.filter((f) => !RECIPIENT.some((r) => r.value === f.value))
  const source = SOURCES.find((s) => s.value === doctype.value)?.label || doctype.value
  return [
    { label: __('Recipient'), items: recipient.filter(matches) },
    { label: __(source), items: fields.filter(matches) },
  ].filter((group) => group.items.length)
})

function pick(item) {
  open.value = false
  emit('pick', `{{ ${item.value} }}`)
}
</script>
