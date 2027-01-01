<template>
  <div class="relative flex flex-col gap-3 rounded-lg border border-outline-gray-2 p-3">
    <!-- in the corner, as it removes the whole button -->
    <Button v-if="removable" class="!absolute right-2 top-2" variant="ghost" :title="__('Remove button')" :aria-label="__('Remove button')" @click="emit('remove')">
      <LucideX class="size-4" />
    </Button>
    <div class="fields">
      <FormControl
        :model-value="button.button_type"
        type="select"
        :label="__('Button Type')"
        :options="types.map((t) => ({ label: __(BUTTONS[t].label), value: t }))"
        :disabled="disabled || types.length === 1"
        @update:model-value="(type) => emit('change-type', type)"
      />
      <FormControl
        v-model="button.button_label"
        type="text"
        :label="__('Button Label')"
        :placeholder="__(BUTTONS[button.button_type].example)"
        :maxlength="BUTTONS[button.button_type].max"
        :disabled="disabled"
      />

      <template v-if="button.button_type === 'Visit Website'">
        <FormControl v-model="button.website_url" type="text" :label="__('Website URL')" placeholder="https://example.com" :disabled="disabled" />
        <FormControl
          v-model="button.url_type"
          type="select"
          :label="__('URL Type')"
          :options="[
            { label: __('Static: the same for everyone'), value: 'Static' },
            { label: __('Dynamic: different for each person'), value: 'Dynamic' },
          ]"
          :disabled="disabled"
        />
        <FormControl
          v-if="button.url_type === 'Dynamic'"
          v-model="button.example_url"
          type="text"
          :label="__('Example URL')"
          placeholder="https://example.com/order/1042"
          :description="__(DYNAMIC_HINT)"
          :disabled="disabled"
        />
      </template>

      <FormControl
        v-else-if="button.button_type === 'Call Phone'"
        v-model="button.phone_number"
        type="tel"
        :label="__('Phone Number')"
        placeholder="+919876543210"
        :disabled="disabled"
      />

      <template v-else-if="button.button_type === 'Flow'">
        <div class="min-w-0">
          <Link
            :model-value="button.flow"
            doctype="WhatsApp Flow"
            :filters="flowFilters(otherAccounts)"
            :label="__('WhatsApp Flow')"
            :placeholder="__('Select a flow')"
            :disabled="disabled"
            @update:model-value="(flow) => emit('change-flow', flow || '')"
          />
          <p v-if="!disabled" class="mt-1.5 text-sm text-ink-gray-5">{{ __('Only published flows of the account that sends the template.') }}</p>
        </div>
        <FormControl
          v-model="button.flow_action"
          type="select"
          :label="__('Flow Action')"
          :options="[
            { label: __('Open a screen'), value: 'navigate' },
            { label: __('Exchange data'), value: 'data_exchange' },
          ]"
          :disabled="disabled"
        />
        <FormControl
          v-if="button.flow_action === 'navigate' && screens.length"
          v-model="button.navigate_screen"
          type="select"
          :label="__('First screen')"
          :options="screenOptions"
          :disabled="disabled"
        />
        <!-- the flow's screens are not known here -->
        <FormControl
          v-else-if="button.flow_action === 'navigate' && button.flow"
          v-model="button.navigate_screen"
          type="text"
          :label="__('First screen')"
          :description="__('The ID of the screen that opens first.')"
          :disabled="disabled"
        />
      </template>

      <template v-else-if="button.button_type === 'OTP'">
        <FormControl
          v-model="button.otp_type"
          type="select"
          :label="__('OTP Type')"
          :options="[
            { label: __('Copy code'), value: 'COPY_CODE' },
            { label: __('One tap (Android)'), value: 'ONE_TAP' },
            { label: __('Zero tap (Android)'), value: 'ZERO_TAP' },
          ]"
          :disabled="disabled"
        />
        <template v-if="['ONE_TAP', 'ZERO_TAP'].includes(button.otp_type)">
          <FormControl v-model="button.package_name" type="text" :label="__('Package Name')" placeholder="com.example.app" :disabled="disabled" />
          <FormControl v-model="button.signature_hash" type="text" :label="__('Signature Hash')" :maxlength="11" :disabled="disabled" />
          <FormControl
            v-if="button.otp_type === 'ONE_TAP'"
            v-model="button.autofill_text"
            type="text"
            :label="__('Autofill Text')"
            :placeholder="__('Autofill')"
            :disabled="disabled"
          />
        </template>
      </template>
    </div>
    <FormControl
      v-if="button.button_type === 'OTP' && button.otp_type === 'ZERO_TAP'"
      v-model="button.zero_tap_terms_accepted"
      type="checkbox"
      :label="__('I accept WhatsApp\'s terms for zero-tap login codes')"
      :disabled="disabled"
    />
    <ErrorMessage v-if="error" data-error :message="error" />
  </div>
</template>

<script setup>
// One button of a WhatsApp template: its type, its label, and the fields that type needs.
import Link from '@/components/Controls/Link.vue'
import { withCurrent } from '@/utils/templateVariables.js'
import { BUTTONS, flowFilters } from '@/utils/whatsappTemplate.js'
import { computed } from 'vue'
import LucideX from '~icons/lucide/x'

const props = defineProps({
  types: { type: Array, required: true },
  disabled: { type: Boolean, default: false },
  removable: { type: Boolean, default: false },
  error: { type: String, default: '' },
  // the screens of the button's flow: { label, value }
  screens: { type: Array, default: () => [] },
  // the WhatsApp accounts whose flows this template cannot open
  otherAccounts: { type: Array, default: () => [] },
})
const button = defineModel('button', { type: Object, required: true })
const emit = defineEmits(['change-type', 'change-flow', 'remove'])

const screenOptions = computed(() => [
  { label: __('Choose a screen'), value: '' },
  ...withCurrent(props.screens, button.value.navigate_screen),
])

const DYNAMIC_HINT = 'End the Website URL with {{1}}, and give one full address as an example.'
</script>

<style scoped>
.fields {
  display: grid;
  /* a hint below one field does not move the others down */
  align-items: start;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
}
</style>
