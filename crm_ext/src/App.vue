<template>
  <FrappeUIProvider>
    <template v-if="page && !campaignsAccess.loaded" />
    <LockedPage v-else-if="page && !campaignsAccess.allowed" :label="page.section.label" />
    <template v-else-if="page">
      <component
        :is="page.section.page || RecordList"
        v-if="page.kind === 'list'"
        :key="page.name"
        :section="page.section"
      />
      <component
        :is="page.section.form"
        v-else
        :key="docname"
        :docname="docname"
      />
    </template>
    <MsuiteDialogs />
  </FrappeUIProvider>
</template>

<script setup>
// The root of the added pages: shows the page for the CRM route in `state`,
// or nothing when CRM is on one of its own pages.
import LockedPage from '@/components/LockedPage.vue'
import RecordList from '@/pages/RecordList.vue'
import { campaignsAccess, loadCampaignsAccess } from '@/stores/access.js'
import { routeFor } from '@/pages.js'
import { MsuiteDialogs } from '@/stores/global.js'
import { FrappeUIProvider } from 'frappe-ui'
import { computed } from 'vue'

const props = defineProps({ state: { type: Object, required: true } })

loadCampaignsAccess()

const page = computed(() => props.state.route && routeFor(props.state.route.name))
const docname = computed(() => props.state.route?.params?.docname)
</script>
