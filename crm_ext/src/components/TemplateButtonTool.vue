<template>
  <div class="flex flex-col gap-2" :class="open && 'w-full'" data-msuite-template-button>
    <div v-if="!open" class="flex justify-end">
      <Button variant="subtle" size="sm" :label="__('Insert Button')" @click="show">
        <template #prefix><LucidePlus class="size-3.5" /></template>
      </Button>
    </div>

    <div v-else class="flex flex-col gap-3 rounded-lg border border-outline-gray-2 bg-surface-base p-4">
      <div class="flex items-center justify-between">
        <span class="text-base font-medium text-ink-gray-9">{{ editing ? __('Edit button') : __('Insert a button') }}</span>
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
        <ColourField v-model="colour" :label="__('Colour')" :options="BUTTON_COLOURS" />
        <ColourField
          v-model="textColour"
          :label="__('Text colour')"
          :options="TEXT_COLOURS"
          :auto-label="__('Auto')"
          :auto-title="__('White or black, whichever reads better on the button colour')"
          picker-start="#ffffff"
        />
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

      <div v-if="!pagePreview" class="rounded-md border border-dashed border-outline-gray-2 bg-surface-gray-1 px-3 py-2">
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
        <Button variant="solid" :label="editing ? __('Update') : __('Insert')" :loading="busy" :disabled="!text.trim()" @click="insert" />
      </div>
    </div>
  </div>
</template>

<script setup>
// "Insert Button" for CRM's email template editor (Settings > Templates): a
// call-to-action button from a text and a link, without writing HTML.
// templateTools.js mounts it inside CRM's editor and does the inserting.
import ColourField from '@/components/ColourField.vue'
import {
  BUTTON_COLOURS,
  BUTTON_POSITIONS,
  TEXT_COLOURS,
  buttonHtml,
  buttonLink,
} from '@/utils/emailButton.js'
import LucidePlus from '~icons/lucide/plus'
import LucideX from '~icons/lucide/x'
import { computed, nextTick, ref, watch } from 'vue'

const props = defineProps({
  // { isRichText(): boolean, insert(html): Promise<void> }
  editor: { type: Object, required: true },
  // The page shows the button in its own preview, from the `draft` event
  pagePreview: { type: Boolean, default: false },
})
// `draft`: the button's HTML as the form has it now, or null when the form closes
const emit = defineEmits(['draft'])

const LINK_PLACEHOLDER = 'https://example.com/register'
const LINK_HELP = 'Where the button goes: a web address, an email (mailto:) or a variable such as {{ event_url }}.'
const POSITION_LABELS = { left: 'Left', center: 'Centre', right: 'Right' }

const open = ref(false)
const text = ref('')
const link = ref('')
const colour = ref(BUTTON_COLOURS[0].value)
// '' is Auto: white or black, whichever reads better
const textColour = ref('')
const position = ref('center')
const richText = ref(false)
const error = ref('')
const busy = ref(false)
const textField = ref(null)

const previewHtml = computed(() =>
  buttonHtml({ text: text.value, link: '#', colour: colour.value, textColour: textColour.value, position: position.value }),
)

const editing = ref(false) // a button that is already in the content

watch([open, previewHtml], () => emit('draft', open.value ? previewHtml.value : null))

function show() {
  text.value = ''
  link.value = ''
  editing.value = false
  openForm()
}

/** Opens the form for a button in the content. `values` come from readButton(). */
function edit(values) {
  text.value = values.text
  link.value = values.link
  colour.value = values.colour
  textColour.value = values.textColour
  position.value = values.position
  editing.value = true
  openForm()
}

/** The button was dragged to another side. */
function setPosition(value) {
  position.value = value
}

/** The page was asked to save while the form is open. */
function remind() {
  error.value = editing.value ? __('Update or cancel this button before you save.') : __('Insert or cancel this button before you save.')
  textField.value?.$el?.scrollIntoView?.({ block: 'center' })
}

defineExpose({ edit, setPosition, remind })

function openForm() {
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
    await props.editor.insert(buttonHtml({
        text: text.value,
        link: href,
        colour: colour.value,
        textColour: textColour.value,
        position: position.value,
      }))
    open.value = false
  } catch (err) {
    error.value = err?.message || __('Could not insert the button')
  } finally {
    busy.value = false
  }
}
</script>
