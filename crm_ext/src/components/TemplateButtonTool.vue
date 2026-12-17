<template>
  <div class="flex flex-col gap-2" data-msuite-template-button>
    <div v-if="!open" class="flex justify-end">
      <Button variant="subtle" size="sm" :label="__('Insert Button')" @click="show">
        <template #prefix><LucidePlus class="size-3.5" /></template>
      </Button>
    </div>

    <div v-else class="flex flex-col gap-3 rounded-lg border border-outline-gray-2 bg-surface-base p-4">
      <div class="flex items-center justify-between">
        <span class="text-base font-medium text-ink-gray-9">{{ __('Insert a button') }}</span>
        <Button variant="ghost" size="sm" :aria-label="__('Close')" @click="open = false">
          <LucideX class="size-4" />
        </Button>
      </div>

      <div class="flex flex-wrap gap-3">
        <div class="min-w-48 flex-1">
          <FormControl
            ref="textField"
            v-model="text"
            :label="__('Button text')"
            :placeholder="__('Register now')"
            :maxlength="60"
          />
        </div>
        <div class="min-w-48 flex-[2]">
          <FormControl v-model="link" :label="__('Link')" :placeholder="LINK_PLACEHOLDER" />
        </div>
      </div>
      <p class="-mt-1 text-sm text-ink-gray-5">{{ __(LINK_HELP) }}</p>

      <div class="flex flex-wrap items-end gap-6">
        <div class="flex flex-col gap-1.5">
          <span class="text-sm text-ink-gray-6">{{ __('Colour') }}</span>
          <div class="flex items-center gap-2">
            <button
              v-for="c in BUTTON_COLOURS"
              :key="c.value"
              type="button"
              class="size-6 rounded-full border-2"
              :class="colour === c.value ? 'border-outline-gray-5' : 'border-transparent'"
              :style="{ background: c.value }"
              :aria-label="__(c.label)"
              :aria-pressed="colour === c.value"
              @click="pickColour(c.value)"
            />
            <!-- any other colour: the swatch opens the browser's colour picker -->
            <label
              class="relative size-6 cursor-pointer rounded-full border-2"
              :class="isCustom ? 'border-outline-gray-5' : 'border-transparent'"
              :style="{ background: isCustom ? colour : RAINBOW }"
              :title="__('Pick any colour')"
            >
              <input
                type="color"
                class="absolute inset-0 size-full cursor-pointer opacity-0"
                :value="colour"
                :aria-label="__('Pick any colour')"
                @input="pickColour($event.target.value)"
              />
            </label>
            <TextInput
              v-model="hex"
              class="w-24"
              size="sm"
              placeholder="#2563eb"
              :aria-label="__('Colour code')"
              @update:model-value="typeHex"
            />
          </div>
        </div>
        <div class="flex flex-col gap-1.5">
          <span class="text-sm text-ink-gray-6">{{ __('Position') }}</span>
          <div class="flex gap-1">
            <Button
              v-for="p in BUTTON_POSITIONS"
              :key="p"
              size="sm"
              :variant="position === p ? 'solid' : 'subtle'"
              :label="__(POSITION_LABELS[p])"
              @click="position = p"
            />
          </div>
        </div>
      </div>

      <div class="rounded-md border border-dashed border-outline-gray-2 bg-surface-gray-1 px-3 py-2">
        <div class="mb-1 text-xs text-ink-gray-5">{{ __('Preview') }}</div>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div v-html="previewHtml" />
      </div>

      <p v-if="richText" class="rounded-md bg-surface-amber-1 px-3 py-2 text-sm text-ink-gray-8">
        {{ __('A button needs HTML content. Inserting switches Content Type to HTML and keeps your text.') }}
      </p>
      <ErrorMessage v-if="error" :message="error" />

      <div class="flex justify-end gap-2">
        <Button :label="__('Cancel')" @click="open = false" />
        <Button variant="solid" :label="__('Insert')" :loading="busy" :disabled="!text.trim()" @click="insert" />
      </div>
    </div>
  </div>
</template>

<script setup>
// "Insert Button" for CRM's email template editor (Settings > Templates): a
// call-to-action button from a text and a link, without writing HTML.
// templateTools.js mounts it inside CRM's editor and does the inserting.
import {
  BUTTON_COLOURS,
  BUTTON_POSITIONS,
  buttonHtml,
  buttonLink,
  normalizeColour,
} from '@/utils/emailButton.js'
import { TextInput } from 'frappe-ui'
import LucidePlus from '~icons/lucide/plus'
import LucideX from '~icons/lucide/x'
import { computed, nextTick, ref } from 'vue'

const props = defineProps({
  // { isRichText(): boolean, insert(html): Promise<void> }
  editor: { type: Object, required: true },
})

const LINK_PLACEHOLDER = 'https://example.com/register'
const LINK_HELP = 'Where the button goes: a web address, an email (mailto:) or a variable such as {{ event_url }}.'
const POSITION_LABELS = { left: 'Left', center: 'Centre', right: 'Right' }

const open = ref(false)
const text = ref('')
const link = ref('')
const RAINBOW = 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)'

const colour = ref(BUTTON_COLOURS[0].value)
const hex = ref(colour.value)
const isCustom = computed(() => !BUTTON_COLOURS.some((c) => c.value === colour.value))

function pickColour(value) {
  colour.value = value
  hex.value = value
}

// Typing a code changes the colour once it is a whole colour code
function typeHex(value) {
  const parsed = normalizeColour(value)
  if (parsed) colour.value = parsed
}
const position = ref('center')
const richText = ref(false)
const error = ref('')
const busy = ref(false)
const textField = ref(null)

const previewHtml = computed(() =>
  buttonHtml({ text: text.value, link: '#', colour: colour.value, position: position.value }),
)

function show() {
  text.value = ''
  link.value = ''
  error.value = ''
  richText.value = props.editor.isRichText()
  open.value = true
  nextTick(() => textField.value?.$el?.querySelector('input')?.focus())
}

async function insert() {
  error.value = ''
  const href = buttonLink(link.value)
  if (href === null) {
    error.value = __('Use a web address (https://…), mailto: or tel:.')
    return
  }
  if (!href) {
    error.value = __('Enter where the button should go.')
    return
  }
  busy.value = true
  try {
    await props.editor.insert(buttonHtml({ text: text.value, link: href, colour: colour.value, position: position.value }))
    open.value = false
  } catch (err) {
    error.value = err?.message || __('Could not insert the button')
  } finally {
    busy.value = false
  }
}
</script>
