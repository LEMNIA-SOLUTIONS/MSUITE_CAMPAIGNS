<template>
  <div class="pb-3 text-base">
    <p v-if="links && !links.length" class="text-ink-gray-5">{{ __('No lead or deal has this email address.') }}</p>
    <div v-for="linked in links || []" :key="`${linked.doctype}:${linked.name}`" class="flex items-baseline gap-3 py-1">
      <span class="w-12 shrink-0 text-ink-gray-5">{{ __(linked.doctype === 'CRM Lead' ? 'Lead' : 'Deal') }}</span>
      <router-link :to="routeOf(linked)" class="min-w-0 truncate text-ink-gray-8 hover:underline">{{ linked.title }}</router-link>
    </div>
  </div>
</template>

<script setup>
// The leads and deals with an unsubscribed address, in the side panel of its CRM record page.
import { call } from 'frappe-ui'
import { ref } from 'vue'

const props = defineProps({ docname: { type: String, required: true } })
const links = ref(null)

call('msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribe', { name: props.docname })
  .then((record) => (links.value = record.linked_records || []))
  .catch(() => (links.value = []))

function routeOf(linked) {
  return linked.doctype === 'CRM Lead'
    ? { name: 'Lead', params: { leadId: linked.name } }
    : { name: 'Deal', params: { dealId: linked.name } }
}
</script>
