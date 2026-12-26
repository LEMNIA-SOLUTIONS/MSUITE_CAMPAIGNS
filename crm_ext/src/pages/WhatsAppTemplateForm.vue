<template>
  <component :is="campaignsAccess.hasMsuiteFrontend ? WhatsAppTemplateEditor : WhatsAppTemplateFields" :docname="docname" />
</template>

<script setup>
// The page of one WhatsApp template: MSuite's own editor on a site with msuite_frontend,
// and a form built into CRM on a site without it.
import WhatsAppTemplateEditor from '@/components/WhatsAppTemplateEditor.vue'
import WhatsAppTemplateFields from '@/components/WhatsAppTemplateFields.vue'
import { campaignsAccess } from '@/stores/access.js'

defineProps({ docname: { type: String, required: true } })
</script>
