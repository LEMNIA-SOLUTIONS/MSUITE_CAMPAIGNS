<template>
  <div class="flex flex-col gap-1.5">
    <span class="text-sm text-ink-gray-6">{{ label }}</span>
    <div class="flex items-center gap-2">
      <button
        v-if="autoLabel"
        type="button"
        class="h-6 rounded-full border-2 px-2 text-xs text-ink-gray-8"
        :class="modelValue === '' ? 'border-outline-gray-5 bg-surface-gray-3' : 'border-outline-gray-2'"
        :aria-pressed="modelValue === ''"
        :title="autoTitle"
        @click="pick('')"
      >
        {{ autoLabel }}
      </button>
      <button
        v-for="c in options"
        :key="c.value"
        type="button"
        class="size-6 rounded-full border-2"
        :class="modelValue === c.value ? 'border-outline-gray-5' : 'border-outline-gray-2'"
        :style="{ background: c.value }"
        :aria-label="__(c.label)"
        :aria-pressed="modelValue === c.value"
        @click="pick(c.value)"
      />
      <!-- any other colour: the swatch opens the browser's colour picker -->
      <label
        class="relative size-6 cursor-pointer rounded-full border-2"
        :class="isCustom ? 'border-outline-gray-5' : 'border-transparent'"
        :style="{ background: isCustom ? modelValue : RAINBOW }"
        :title="__('Pick any colour')"
      >
        <input
          type="color"
          class="absolute inset-0 size-full cursor-pointer opacity-0"
          :value="modelValue || pickerStart"
          :aria-label="__('Pick any colour')"
          @input="pick($event.target.value)"
        />
      </label>
      <TextInput
        v-model="code"
        class="w-24"
        size="sm"
        :placeholder="pickerStart"
        :aria-label="__('Colour code')"
        @update:model-value="typeCode"
      />
    </div>
  </div>
</template>

<script setup>
// A colour choice: preset swatches, the browser's colour picker and a colour
// code field. An optional "Auto" choice stands for '' (decided elsewhere).
import { normalizeColour } from '@/utils/emailButton.js'
import { TextInput } from 'frappe-ui'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, required: true },
  options: { type: Array, required: true },
  autoLabel: { type: String, default: '' },
  autoTitle: { type: String, default: '' },
  // Where the picker opens, and the code field's hint, when nothing is picked
  pickerStart: { type: String, default: '#2563eb' },
})
const emit = defineEmits(['update:modelValue'])

const RAINBOW = 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)'

const code = ref(props.modelValue)
const isCustom = computed(
  () => props.modelValue !== '' && !props.options.some((c) => c.value === props.modelValue),
)

watch(
  () => props.modelValue,
  (value) => {
    if (normalizeColour(code.value) !== value) code.value = value
  },
)

function pick(value) {
  code.value = value
  emit('update:modelValue', value)
}

// Typing a code changes the colour once it is a whole colour code
function typeCode(value) {
  const parsed = normalizeColour(value)
  if (parsed) emit('update:modelValue', parsed)
}
</script>
