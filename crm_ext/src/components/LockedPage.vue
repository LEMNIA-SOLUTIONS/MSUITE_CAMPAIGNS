<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
    <div class="grid size-12 place-items-center rounded-full bg-surface-gray-2">
      <LucideLock class="size-5 text-ink-gray-6" />
    </div>
    <div class="text-lg font-semibold text-ink-gray-9">{{ __('{0} is locked', [__(label)]) }}</div>
    <p class="max-w-md text-base text-ink-gray-6">
      {{ __('Your subscription does not include Campaigns. Ask your administrator to add the Campaigns plan to use Recipients, Broadcasts and Unsubscribes.') }}
    </p>
  </div>
</template>

<script setup>
// Shown in place of a Campaigns page when the subscription does not include it.
import LucideLock from '~icons/lucide/lock'

defineProps({ label: { type: String, default: 'Campaigns' } })
</script>
