<template>
  <slot />
</template>

<script setup>
// Around a page shown in a tab of CRM's own record page: its header buttons go on top of the tab,
// as the page header is CRM's (see LayoutHeader.vue).
import { provide } from 'vue'

provide('msuite-inline', true)
</script>
