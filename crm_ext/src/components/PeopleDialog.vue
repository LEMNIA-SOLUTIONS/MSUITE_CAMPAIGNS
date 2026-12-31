<template>
  <Dialog v-model:open="open" :title="__('People')" size="2xl" :actions="actions">
    <template #default>
      <IndividualPeople v-model:rows="rows" :channels="channels" />
    </template>
  </Dialog>
</template>

<script setup>
// The people an "Individual" broadcast goes to, opened from CRM's record page of the draft.
import IndividualPeople from '@/components/IndividualPeople.vue'
import { Dialog } from 'frappe-ui'
import { ref } from 'vue'

const props = defineProps({
  people: { type: Array, default: () => [] },
  channels: { type: Array, default: () => [] },
  // (rows) => saves them; resolves with whether it worked
  save: { type: Function, required: true },
})

const open = ref(true)
const rows = ref([...props.people])
const actions = [
  {
    label: __('Save'),
    variant: 'solid',
    onClick: async () => {
      if (await props.save(rows.value)) open.value = false
    },
  },
]
</script>
