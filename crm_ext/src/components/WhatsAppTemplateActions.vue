<template>
  <Button v-if="perms.write" :label="record.msuite_disabled ? __('Enable') : __('Disable')" :loading="switching" :disabled="disabled || switching" @click="toggle" />
  <Button v-if="perms.delete" theme="red" :label="__('Delete')" :disabled="disabled || switching" @click="confirmDeleteTemplates([template], (kept) => kept.length || emit('deleted'))" />
</template>

<script setup>
// The Enable or Disable, and Delete buttons at the top of a WhatsApp template's page.
import { confirmDeleteTemplates, setTemplateEnabled } from '@/utils/templateActions.js'
import { computed, ref } from 'vue'

const props = defineProps({
  // The WhatsApp Templates record
  record: { type: Object, required: true },
  // { write, delete }
  perms: { type: Object, required: true },
  disabled: { type: Boolean, default: false },
})
// `switched` carries the new value of msuite_disabled
const emit = defineEmits(['switched', 'deleted'])

const template = computed(() => ({
  doctype: 'WhatsApp Templates',
  name: props.record.name,
  label: props.record.template_name || props.record.name,
  onMeta: Boolean(props.record.id),
}))

const switching = ref(false)
async function toggle() {
  const disable = !props.record.msuite_disabled
  switching.value = true
  if (await setTemplateEnabled(template.value, !disable)) emit('switched', disable ? 1 : 0)
  switching.value = false
}
</script>
