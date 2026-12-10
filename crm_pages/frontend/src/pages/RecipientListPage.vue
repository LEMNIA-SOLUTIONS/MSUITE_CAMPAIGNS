<template>
  <!-- keyed so saving a new list, which moves to its own URL, reloads the form -->
  <RecipientListForm :key="docname" :docname="docname" />
</template>

<script setup>
import RecipientListForm from '@/components/RecipientListForm.vue'

defineProps({ docname: { type: String, required: true } })
</script>
