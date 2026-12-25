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

          <WhatsAppChatPreview :message="message" />
          <p v-if="note" class="text-sm text-ink-gray-5">{{ note }}</p>
        </template>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// A broadcast's WhatsApp message as a recipient gets it. Shown before launch; the
// form passes the recipient stepping and its notes through the slots.
import WhatsAppChatPreview from '@/components/WhatsAppChatPreview.vue'
import { Dialog, LoadingIndicator } from 'frappe-ui'

const open = defineModel('open', { type: Boolean, default: false })
defineProps({
  title: { type: String, required: true },
  message: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  note: { type: String, default: '' },
})
</script>
