<template>
  <Popover v-model:open="open" align="end">
    <template #trigger>
      <Button :label="__('Columns')">
        <template #prefix><LucideColumns2 class="size-4" /></template>
      </Button>
    </template>
    <div class="flex w-64 flex-col gap-1 p-1">
      <template v-if="!adding">
        <div
          v-for="(column, idx) in columns"
          :key="column.key"
          class="flex items-center justify-between gap-2 rounded px-2 py-1 text-base text-ink-gray-8 hover:bg-surface-gray-2"
        >
          <span class="truncate">{{ __(column.label) }}</span>
          <div class="flex shrink-0 items-center">
            <Button variant="ghost" size="sm" :disabled="idx === 0" :aria-label="__('Move up')" @click="move(idx, -1)">
              <LucideArrowUp class="size-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              :disabled="columns.length === 1"
              :aria-label="__('Remove column')"
              @click="update(columns.filter((_, i) => i !== idx))"
            >
              <LucideX class="size-3.5" />
            </Button>
          </div>
        </div>
        <div class="my-1 border-t border-outline-gray-2" />
        <Button variant="ghost" class="justify-start" :label="__('Add Column')" @click="adding = true">
          <template #prefix><LucidePlus class="size-4" /></template>
        </Button>
        <Button variant="ghost" class="justify-start" :label="__('Reset to Default')" @click="update(defaults)">
          <template #prefix><LucideRotateCcw class="size-4" /></template>
        </Button>
      </template>
      <!-- picking a column to add: a list here, so it stays inside the popover -->
      <template v-else>
        <TextInput v-model="term" :placeholder="__('Search fields')" />
        <div class="max-h-64 overflow-y-auto">
          <button
            v-for="field in addable"
            :key="field.key"
            type="button"
            class="block w-full truncate rounded px-2 py-1.5 text-left text-base text-ink-gray-8 hover:bg-surface-gray-2"
            @click="add(field)"
          >
            {{ __(field.label) }}
          </button>
          <p v-if="!addable.length" class="px-2 py-1.5 text-sm text-ink-gray-5">{{ __('No more fields') }}</p>
        </div>
        <Button variant="ghost" class="justify-start" :label="__('Back')" @click="adding = false">
          <template #prefix><LucideArrowLeft class="size-4" /></template>
        </Button>
      </template>
    </div>
  </Popover>
</template>

<script setup>
// The "Columns" button of the added lists, as on CRM's own lists: reorder,
// remove and add columns, or go back to the default ones.
import LucideArrowLeft from '~icons/lucide/arrow-left'
import LucideArrowUp from '~icons/lucide/arrow-up'
import LucideColumns2 from '~icons/lucide/columns-2'
import LucidePlus from '~icons/lucide/plus'
import LucideRotateCcw from '~icons/lucide/rotate-ccw'
import LucideX from '~icons/lucide/x'
import { Popover, TextInput } from 'frappe-ui'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  // shown now: [{ key, label, width, type }]
  columns: { type: Array, required: true },
  // that can be added: [{ key, label, type }]
  available: { type: Array, required: true },
  defaults: { type: Array, required: true },
})
const emit = defineEmits(['update:columns'])

const open = ref(false)
const adding = ref(false)
const term = ref('')

watch(open, (value) => {
  if (!value) {
    adding.value = false
    term.value = ''
  }
})

const addable = computed(() => {
  const text = term.value.trim().toLowerCase()
  return props.available.filter(
    (f) => !props.columns.some((c) => c.key === f.key) && (!text || f.label.toLowerCase().includes(text)),
  )
})

function update(columns) {
  emit('update:columns', columns.map((c) => ({ ...c })))
}

function move(idx, step) {
  const next = [...props.columns]
  ;[next[idx + step], next[idx]] = [next[idx], next[idx + step]]
  update(next)
}

function add(field) {
  update([...props.columns, { key: field.key, label: field.label, type: field.type, width: '1fr' }])
  adding.value = false
  term.value = ''
}
</script>
