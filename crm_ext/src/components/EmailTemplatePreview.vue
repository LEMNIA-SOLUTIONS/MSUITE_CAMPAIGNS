<template>
  <span class="text-sm text-ink-gray-6">{{ __('Preview') }}</span>
  <div class="overflow-hidden rounded-lg border border-outline-gray-2">
    <div class="border-b border-outline-gray-2 bg-surface-gray-1 px-4 py-3">
      <p class="truncate text-base font-medium" :class="subject ? 'text-ink-gray-9' : 'text-ink-gray-5'">
        {{ fill(subject) || __('Your subject shows here') }}
      </p>
    </div>
    <!-- sandboxed: no scripts; white, as inboxes show an email -->
    <iframe :srcdoc="page" sandbox="" :title="__('Email preview')" class="page block w-full border-0 bg-white" />
  </div>
</template>

<script setup>
// The email as one sample recipient sees it, redrawn shortly after typing stops.
import { previewTemplate } from '@/utils/htmlSource.js'
import { onUnmounted, ref, watch } from 'vue'

const props = defineProps({ subject: { type: String, default: '' }, body: { type: String, default: '' }, fields: { type: Array, default: () => [] } })

const SAMPLE = { first_name: 'Priya', recipient_name: 'Priya Nair', email_address: 'priya@example.com' }
const page = ref('')

// a field of the record shows as its label, such as [City]
function fieldLabel(name) {
  const label = props.fields.find((f) => f.value === name)?.label
  return label && `[${label}]`
}

function fill(text) {
  return previewTemplate(text, (name) => SAMPLE[name] || fieldLabel(name))
}

function draw() {
  const body = fill(props.body) || `<p style="color:#777">${__('Your content shows here')}</p>`
  page.value = `<style>body{margin:16px;font:15px/1.5 Arial,Helvetica,sans-serif;color:#1f2937;overflow-wrap:anywhere}img{max-width:100%}</style>${body}`
}
draw()

let timer = null
watch(
  () => [props.body, props.fields],
  () => {
    clearTimeout(timer)
    timer = setTimeout(draw, 250)
  },
)
onUnmounted(() => clearTimeout(timer))
</script>

<style scoped>
/* as tall as the window allows, so most emails show without scrolling */
.page {
  height: max(24rem, calc(100vh - 11rem));
}
</style>
