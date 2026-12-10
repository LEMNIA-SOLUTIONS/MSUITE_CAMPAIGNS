<template>
  <!-- keyed so saving a new broadcast, which moves to its own URL, reloads the form -->
  <BroadcastForm :key="docname" :docname="docname" />
</template>

<script setup>
import BroadcastForm from '@/components/BroadcastForm.vue'

defineProps({ docname: { type: String, required: true } })
</script>
