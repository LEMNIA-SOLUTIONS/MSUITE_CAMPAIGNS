<template>
  <div v-if="inline" class="flex flex-wrap items-center justify-end gap-2 px-6 pt-4">
    <slot name="right-header" />
  </div>
  <Teleport v-else-if="showHeader" to="#app-header">
    <slot>
      <header
        class="msuite-header flex h-10.5 items-center justify-between py-[7px] sm:pl-5 pl-2"
      >
        <div class="msuite-header-title flex items-center gap-2">
          <slot name="left-header" />
        </div>
        <div class="msuite-header-actions flex items-center gap-2">
          <slot name="right-header" class="flex items-center gap-2" />
        </div>
      </header>
    </slot>
  </Teleport>
</template>
<script setup>
import { inject, ref, nextTick } from 'vue'

// in a tab of CRM's record page (see InlinePart.vue)
const inline = inject('msuite-inline', false)

const showHeader = ref(false)

nextTick(() => {
  showHeader.value = true
})
</script>
