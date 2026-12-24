<template>
  <Dialog v-model:open="open" :title="title" size="3xl">
    <template #default>
      <div class="flex flex-col gap-4">
        <slot name="header-extra" />

        <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
          <LoadingIndicator class="size-5" />
        </div>
        <p v-else-if="error" class="rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4">
          {{ error }}
        </p>
        <template v-else-if="email">
          <!-- how it reached them, when shown for a sent email -->
          <slot name="before" />

          <dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-base">
            <template v-if="!email.hidden">
              <dt class="text-ink-gray-5">{{ __('From') }}</dt>
              <dd class="truncate text-ink-gray-8">
                {{ email.from_name }}
                <span v-if="email.from_email" class="text-ink-gray-5">&lt;{{ email.from_email }}&gt;</span>
              </dd>
            </template>
            <dt class="text-ink-gray-5">{{ __('To') }}</dt>
            <dd class="truncate text-ink-gray-8">
              <template v-if="email.to">
                {{ email.recipient_name }}
                <span :class="email.recipient_name && 'text-ink-gray-5'">
                  {{ email.recipient_name ? `<${email.to}>` : email.to }}
                </span>
              </template>
              <span v-else class="text-ink-gray-5">{{ __('No recipient yet') }}</span>
            </dd>
            <template v-if="!email.hidden">
              <dt class="text-ink-gray-5">{{ __('Subject') }}</dt>
              <dd class="font-medium text-ink-gray-9">{{ email.subject || __('(No subject)') }}</dd>
            </template>
          </dl>

          <p
            v-if="email.hidden"
            class="rounded-lg bg-surface-gray-2 px-4 py-3 text-base text-ink-gray-6"
          >
            {{ __("You can't view this email because it contains details from records you don't have access to.") }}
          </p>
          <!-- sandboxed: no scripts, links open in a new tab -->
          <iframe
            v-else
            :srcdoc="document"
            sandbox="allow-popups allow-popups-to-escape-sandbox"
            :title="__('Email body')"
            class="h-[55vh] w-full rounded-lg border border-outline-gray-2 bg-white"
          />
          <p v-if="note && !email.hidden" class="text-sm text-ink-gray-5">{{ note }}</p>
        </template>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// A broadcast email as a recipient sees it: sender, recipient, subject and the
// body. Used for the preview before launch and for a sent email in the report;
// either one passes its own extras through the slots.
import { Dialog, LoadingIndicator } from 'frappe-ui'
import { computed } from 'vue'

const open = defineModel('open', { type: Boolean, default: false })
const props = defineProps({
  title: { type: String, required: true },
  email: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  note: { type: String, default: '' },
})

const document = computed(
  () =>
    `<!doctype html><html><head><meta charset="utf-8"><base target="_blank">` +
    `<style>body{margin:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;` +
    `font-size:14px;line-height:1.5;color:#171717}img{max-width:100%}</style></head>` +
    `<body>${props.email?.html || ''}</body></html>`,
)
</script>
