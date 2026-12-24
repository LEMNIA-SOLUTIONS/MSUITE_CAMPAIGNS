<template>
  <Dialog v-model:open="open" :title="title" size="lg">
    <template #default>
      <div class="flex flex-col gap-4">
        <slot name="header-extra" />

        <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
          <LoadingIndicator class="size-5" />
        </div>
        <p v-else-if="error" class="rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4">
          {{ error }}
        </p>
        <template v-else-if="message">
          <slot name="before" />

          <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-base">
            <dt class="text-ink-gray-5">{{ __('To') }}</dt>
            <dd class="truncate text-ink-gray-8">
              <template v-if="message.to">
                {{ message.recipient_name }}
                <span :class="message.recipient_name && 'text-ink-gray-5'">{{ message.to }}</span>
              </template>
              <span v-else class="text-ink-gray-5">{{ __('No recipient yet') }}</span>
            </dd>
            <dt class="text-ink-gray-5">{{ __('Template') }}</dt>
            <dd class="truncate text-ink-gray-8">{{ message.template_name }}</dd>
          </dl>

          <!-- the message as a chat bubble -->
          <div class="rounded-lg bg-surface-gray-2 p-4">
            <div class="max-w-[85%] overflow-hidden rounded-lg border border-outline-gray-2 bg-surface-base shadow-sm">
              <div
                v-if="message.header_type && message.header_type !== 'TEXT'"
                class="flex items-center gap-2 border-b border-outline-gray-2 bg-surface-gray-1 px-3 py-6 text-sm text-ink-gray-5"
              >
                <component :is="mediaIcon" class="size-4" />
                {{ mediaLabel }}
              </div>
              <div class="flex flex-col gap-1.5 px-3 py-2">
                <p v-if="message.header" class="text-base font-semibold text-ink-gray-9">{{ message.header }}</p>
                <p class="whitespace-pre-wrap break-words text-base text-ink-gray-8">{{ message.body }}</p>
                <p v-if="message.footer" class="text-sm text-ink-gray-5">{{ message.footer }}</p>
              </div>
              <div v-if="message.buttons?.length" class="flex flex-col border-t border-outline-gray-2">
                <span
                  v-for="(label, idx) in message.buttons"
                  :key="idx"
                  class="border-outline-gray-2 px-3 py-2 text-center text-base font-medium text-ink-blue-link"
                  :class="idx && 'border-t'"
                >
                  {{ label }}
                </span>
              </div>
            </div>
          </div>
          <p v-if="note" class="text-sm text-ink-gray-5">{{ note }}</p>
        </template>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// A broadcast's WhatsApp message as a recipient gets it: header, text with its
// variables filled, footer and buttons. Shown before launch; the form passes the
// recipient stepping and its notes through the slots.
import LucideFile from '~icons/lucide/file'
import LucideImage from '~icons/lucide/image'
import LucideVideo from '~icons/lucide/video'
import { Dialog, LoadingIndicator } from 'frappe-ui'
import { computed } from 'vue'

const open = defineModel('open', { type: Boolean, default: false })
const props = defineProps({
  title: { type: String, required: true },
  message: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  note: { type: String, default: '' },
})

const MEDIA = {
  IMAGE: { icon: LucideImage, label: 'Image' },
  VIDEO: { icon: LucideVideo, label: 'Video' },
  DOCUMENT: { icon: LucideFile, label: 'Document' },
}
const mediaIcon = computed(() => (MEDIA[props.message?.header_type] || MEDIA.DOCUMENT).icon)
const mediaLabel = computed(() => __((MEDIA[props.message?.header_type] || MEDIA.DOCUMENT).label))
</script>
