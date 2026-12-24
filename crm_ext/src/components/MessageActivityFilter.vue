<template>
  <div v-if="channelOptions.length > 1" class="flex flex-col gap-2">
    <div class="text-base font-medium text-ink-gray-8">
      {{ __('Message activity') }}
      <span class="font-normal text-ink-gray-5">· {{ __('optional, from the broadcasts you sent') }}</span>
    </div>
    <div class="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
      <FormControl
        :modelValue="modelValue.channel || ''"
        type="select"
        :label="__('Channel')"
        :options="channelOptions"
        @update:modelValue="setChannel"
      />
      <template v-if="current">
        <FormControl
          :modelValue="show"
          type="select"
          :label="__('Show')"
          :options="current.show"
          :description="
            show.startsWith('remove') ? __('People who never got a message stay in the list.') : ''
          "
          @update:modelValue="(value) => set({ show: value })"
        />
        <Link
          :key="`template-${current.channel}`"
          :modelValue="modelValue.template"
          :doctype="current.template_doctype"
          :filters="current.template_filters"
          :label="__('Template')"
          :placeholder="__('Any template')"
          @update:modelValue="(template) => set({ template, broadcast: '', broadcasts: [] })"
        />
        <div class="flex flex-col gap-1.5">
          <!-- picks one more each time; the key empties it again after a pick -->
          <Link
            :key="`broadcast-${current.channel}-${broadcasts.length}`"
            modelValue=""
            doctype="Broadcast"
            :filters="broadcastFilters"
            :label="__('Broadcasts')"
            :placeholder="broadcasts.length ? __('Add another broadcast') : __('Any broadcast')"
            @update:modelValue="addBroadcast"
          />
          <div v-if="broadcasts.length" class="flex flex-wrap gap-1.5">
            <span
              v-for="name in broadcasts"
              :key="name"
              class="inline-flex items-center gap-1 rounded bg-surface-gray-2 py-0.5 pl-2 pr-1 text-sm text-ink-gray-8"
            >
              {{ name }}
              <button
                type="button"
                class="inline-flex h-4 w-4 items-center justify-center rounded text-ink-gray-5 hover:text-ink-gray-8"
                :aria-label="__('Remove {0}', [name])"
                @click="removeBroadcast(name)"
              >
                <span class="lucide-x h-3 w-3" aria-hidden="true" />
              </button>
            </span>
          </div>
        </div>
        <FormControl
          :modelValue="modelValue.sent_from"
          type="date"
          :label="__('Sent from')"
          :placeholder="__('Any date')"
          :max="modelValue.sent_to"
          @update:modelValue="(sent_from) => set({ sent_from })"
        />
        <FormControl
          :modelValue="modelValue.sent_to"
          type="date"
          :label="__('Sent to')"
          :placeholder="__('Any date')"
          :min="modelValue.sent_from"
          @update:modelValue="(sent_to) => set({ sent_to })"
        />
      </template>
    </div>
  </div>
</template>

<script setup>
// Filters the people of an import by what they did with a broadcast's message.
// The value is a Recipient List's message_activity as an object, {} for no filter.
// Shows nothing when no channel can send.
import Link from '@/components/Controls/Link.vue'
import { FormControl, call } from 'frappe-ui'
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['update:modelValue'])

const channels = ref([])
call('msuite_campaigns.audience.api.v1.recipient_list.get_message_activity_channels')
  .then((found) => (channels.value = found))
  // the rest of the form works without this filter
  .catch(() => {})

const current = computed(() => channels.value.find((c) => c.channel === props.modelValue.channel))
const show = computed(() => props.modelValue.show || current.value.show[0].value)

const channelOptions = computed(() => {
  const names = channels.value.map((c) => c.channel)
  const saved = props.modelValue.channel
  // a saved channel that cannot be used now stays visible, so it can be taken off
  if (saved && !names.includes(saved)) names.push(saved)
  return [{ label: __('Any'), value: '' }, ...names.map((name) => ({ label: __(name), value: name }))]
})

// The chosen broadcasts. A list saved before several could be picked has one in `broadcast`.
const broadcasts = computed(() => {
  const { broadcast, broadcasts: names } = props.modelValue
  return [...new Set([...(names || []), ...(broadcast ? [broadcast] : [])])]
})

const broadcastFilters = computed(() => {
  const { template_field, broadcast_filters } = current.value
  const { template } = props.modelValue
  const filters = [...broadcast_filters]
  if (template) filters.push(['Broadcast Channel', template_field, '=', template])
  // a broadcast that is already chosen is not offered again
  if (broadcasts.value.length) filters.push(['Broadcast', 'name', 'not in', broadcasts.value])
  return filters
})

function addBroadcast(name) {
  if (name && !broadcasts.value.includes(name)) set({ broadcast: '', broadcasts: [...broadcasts.value, name] })
}

function removeBroadcast(name) {
  set({ broadcast: '', broadcasts: broadcasts.value.filter((b) => b !== name) })
}

/** Change some of the values and keep the others. */
function set(values) {
  emit('update:modelValue', { ...props.modelValue, ...values })
}

/** Change the channel. The choices, templates and broadcasts belong to one channel, the dates do not. */
function setChannel(channel) {
  const { sent_from, sent_to } = props.modelValue
  const choices = channels.value.find((c) => c.channel === channel)?.show
  emit('update:modelValue', channel ? { channel, show: choices?.[0].value, sent_from, sent_to } : {})
}
</script>
