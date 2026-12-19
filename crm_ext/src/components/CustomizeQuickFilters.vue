<template>
  <Dialog v-model:open="show" :title="__('Customize Quick Filters')" size="md">
    <template #default>
      <div class="flex flex-col gap-3">
        <p class="text-sm text-ink-gray-6">
          {{ __('The filters shown above the {0} list, for everyone.', [__(label).toLowerCase()]) }}
        </p>
        <div class="flex flex-col gap-1">
          <div
            v-for="(filter, idx) in chosen"
            :key="filter.fieldname"
            class="flex items-center justify-between rounded-md border border-outline-gray-2 px-3 py-1.5 text-base text-ink-gray-8"
          >
            <span>{{ __(filter.label) }}</span>
            <div class="flex items-center gap-1">
              <Button variant="ghost" size="sm" :disabled="idx === 0" :aria-label="__('Move up')" @click="move(idx, -1)">
                <LucideArrowUp class="size-3.5" />
              </Button>
              <Button variant="ghost" size="sm" :aria-label="__('Remove')" @click="chosen.splice(idx, 1)">
                <LucideX class="size-3.5" />
              </Button>
            </div>
          </div>
          <p v-if="!chosen.length" class="text-sm text-ink-gray-5">{{ __('No quick filters.') }}</p>
        </div>
        <Select
          v-model="adding"
          :placeholder="__('Add filter')"
          :options="addable.map((f) => ({ label: __(f.label), value: f.fieldname }))"
          @update:model-value="add"
        />
        <ErrorMessage v-if="error" :message="error" />
      </div>
    </template>
    <template #actions>
      <div class="flex justify-end gap-2">
        <Button :label="__('Cancel')" @click="show = false" />
        <Button variant="solid" :label="__('Save')" :loading="saving" @click="save" />
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// Chooses the quick filters of an added list, with CRM's own endpoints, so
// they are kept the way CRM keeps its lists' (CRM Global Settings, for everyone).
import LucideArrowUp from '~icons/lucide/arrow-up'
import LucideX from '~icons/lucide/x'
import { Select, call, toast } from 'frappe-ui'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  doctype: { type: String, required: true },
  label: { type: String, required: true },
  // the filters shown now: [{ fieldname, label }]
  current: { type: Array, required: true },
})
const emit = defineEmits(['saved'])
const show = defineModel({ type: Boolean, default: false })

const chosen = ref([])
const fields = ref([])
const adding = ref('')
const saving = ref(false)
const error = ref('')

// The record's own fields only; the standard ones (owner, tags…) are not quick filters
const STANDARD = new Set(['name', 'owner', 'modified_by', '_user_tags', '_liked_by', '_comments', '_assign', 'creation', 'modified'])

const addable = computed(() =>
  fields.value.filter((f) => !STANDARD.has(f.fieldname) && !chosen.value.some((c) => c.fieldname === f.fieldname)),
)

watch(show, async (open) => {
  if (!open) return
  error.value = ''
  chosen.value = props.current.map((f) => ({ fieldname: f.fieldname, label: f.label }))
  if (!fields.value.length) {
    try {
      fields.value = (await call('crm.api.doc.get_filterable_fields', { doctype: props.doctype })) || []
    } catch (err) {
      error.value = err.messages?.[0] || __('Could not load the fields')
    }
  }
})

function add(fieldname) {
  const field = fields.value.find((f) => f.fieldname === fieldname)
  if (field) chosen.value.push({ fieldname: field.fieldname, label: field.label })
  adding.value = ''
}

function move(idx, step) {
  const list = chosen.value
  ;[list[idx + step], list[idx]] = [list[idx], list[idx + step]]
}

async function save() {
  saving.value = true
  error.value = ''
  try {
    await call('crm.api.doc.update_quick_filters', {
      doctype: props.doctype,
      quick_filters: JSON.stringify(chosen.value.map((f) => f.fieldname)),
      old_filters: JSON.stringify(props.current.map((f) => f.fieldname)),
    })
    toast.success(__('Quick filters updated'))
    show.value = false
    emit('saved')
  } catch (err) {
    error.value = err.messages?.[0] || __('Could not save the quick filters')
  } finally {
    saving.value = false
  }
}
</script>
