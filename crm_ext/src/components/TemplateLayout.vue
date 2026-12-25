<template>
  <div class="layout">
    <div class="flex min-w-0 flex-col gap-6"><slot /></div>
    <aside class="preview flex flex-col gap-2" :aria-label="__('Preview')"><slot name="preview" /></aside>
  </div>
</template>

<script setup>
// A template's form with its live preview beside it, or below it on a narrow screen.
</script>

<style scoped>
/* CRM's stylesheet loads after this app's, so its plain utilities would beat
   responsive ones here: the two columns are set in this style instead. */
.layout {
  display: grid;
  gap: 2rem;
  grid-template-columns: minmax(0, 1fr);
  max-width: 96rem;
}
@media (min-width: 1100px) {
  .layout {
    grid-template-columns: minmax(0, 3fr) minmax(20rem, 2fr);
    align-items: start;
  }
  .preview {
    position: sticky;
    top: 0;
  }
}
</style>
