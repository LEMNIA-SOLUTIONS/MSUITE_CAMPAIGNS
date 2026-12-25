<template>
  <section v-if="variables.length" ref="section" class="flex flex-col gap-2">
    <div class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 class="text-sm text-ink-gray-6">{{ __('Variables') }}</h2>
        <p class="text-sm text-ink-gray-5">{{ __('Choose a field to fill each one, or type fixed text that is the same for everyone.') }}</p>
      </div>
      <Button v-if="brackets.length" size="sm" :label="__(CONVERT)" @click="convertBrackets" />
    </div>
    <div v-for="variable in variables" :key="variable.key" class="flex items-center gap-2">
      <span class="w-2/5 shrink-0 truncate text-base text-ink-gray-8" :title="variable.label">{{ variable.label }}</span>
      <div class="min-w-0 flex-1">
        <FormControl
          type="select"
          :model-value="variable.key in drafts ? FIXED : known(variable.name)"
          :options="optionsFor(variable)"
          :aria-label="__('Fill {0}', [variable.label])"
          @update:model-value="(choice) => choose(variable, choice)"
        />
      </div>
      <template v-if="variable.key in drafts">
        <div class="min-w-0 flex-1">
          <TextInput
            v-model="drafts[variable.key]"
            type="text"
            :data-draft="variable.key"
            :placeholder="__('Text for everyone')"
            :aria-label="__('Fixed text for {0}', [variable.label])"
            @keydown.enter.prevent="useText(variable)"
          />
        </div>
        <Button :label="__('Use')" :disabled="!drafts[variable.key].trim()" @click="useText(variable)" />
      </template>
    </div>
  </section>
</template>

<script setup>
// Every variable of an email with what fills it. A choice is written into the
// subject and the content at once, so nothing else has to know about it.
import { RECIPIENT_FIELDS, bracketName, findVariables } from '@/utils/emailVariables.js'
import { computed, reactive, ref } from 'vue'

const props = defineProps({
  subject: { type: String, default: '' },
  body: { type: String, default: '' },
  // [{ label, value }] of the DocType's fields
  fields: { type: Array, required: true },
})
const emit = defineEmits(['fill'])

const FIXED = '__fixed_text__'
const CONVERT = 'Change all [ ] to {{ }}'
const section = ref(null)
// fixed text being typed, by variable
const drafts = reactive({})

const variables = computed(() => findVariables(props.subject, props.body))
const brackets = computed(() => variables.value.filter((v) => !v.name && bracketName(v.label)))

function convertBrackets() {
  // a list of its own: each change makes a new one. Text typed but not used comes first
  const list = [...brackets.value]
  finish()
  for (const variable of list) {
    delete drafts[variable.key]
    emit('fill', variable, { field: bracketName(variable.label) })
  }
}

const fillable = computed(() => [
  ...RECIPIENT_FIELDS.map((f) => ({ label: __(f.label), value: f.value })),
  ...props.fields.filter((f) => !RECIPIENT_FIELDS.some((r) => r.value === f.value)),
])
const known = (name) => (fillable.value.some((f) => f.value === name) ? name : '')

function optionsFor(variable) {
  // a name of its own can also come from the recipient list or the broadcast
  const none = variable.name && !variable.name.includes('.') ? __('Fill in the broadcast') : __('Choose a field')
  return [{ label: none, value: '' }, { label: __('Fixed text'), value: FIXED }, ...fillable.value]
}

function choose(variable, choice) {
  if (choice === FIXED) {
    drafts[variable.key] = ''
    // the closing list gives the focus back to its button first
    setTimeout(() => {
      const inputs = section.value?.querySelectorAll('input[data-draft]') || []
      ;[...inputs].find((input) => input.dataset.draft === variable.key)?.focus()
    }, 150)
  }
  else {
    delete drafts[variable.key]
    if (choice) emit('fill', variable, { field: choice })
  }
}

function useText(variable) {
  const words = drafts[variable.key]?.trim()
  if (!words) return
  delete drafts[variable.key]
  emit('fill', variable, { words })
}

/** Text typed but not used yet, before a save. */
function finish() {
  for (const variable of variables.value) useText(variable)
}

defineExpose({ finish })
</script>
