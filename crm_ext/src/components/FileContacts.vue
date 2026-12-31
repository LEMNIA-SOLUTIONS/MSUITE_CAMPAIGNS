<template>
  <div class="flex flex-col gap-4">
    <FileUploader :fileTypes="['.csv', '.xlsx', '.xls']" @success="onUploaded">
      <template #default="{ openFileSelector, uploading, progress }">
        <button
          type="button"
          class="flex w-full flex-col items-center gap-1 rounded-lg border border-dashed border-outline-gray-3 px-4 py-6 text-base text-ink-gray-7 hover:bg-surface-gray-1"
          @click="openFileSelector()"
        >
          <LucideUpload class="size-5" />
          <span v-if="uploading">{{ __('Uploading {0}%', [progress]) }}</span>
          <span v-else-if="file">{{ file.file_name }}</span>
          <span v-else>{{ __('Choose a CSV or Excel file') }}</span>
          <span class="text-sm text-ink-gray-5">
            {{ __('First row must be column names, like name, mobile, email') }}
          </span>
        </button>
      </template>
    </FileUploader>

    <template v-if="preview">
      <div class="text-base font-medium text-ink-gray-8">{{ __('Which column holds…') }}</div>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <FormControl
          v-model="columns.name_column"
          type="select"
          :label="__('Name')"
          :options="columnOptions"
        />
        <FormControl
          v-model="columns.email_column"
          type="select"
          :label="__('Email')"
          :options="columnOptions"
        />
        <FormControl
          v-model="columns.phone_column"
          type="select"
          :label="__('Phone')"
          :options="columnOptions"
        />
      </div>
      <div
        class="flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3"
      >
        <span class="text-base text-ink-gray-7">
          {{ __('Rows in file') }}:
          <span class="font-semibold text-ink-gray-9">{{ preview.total_rows }}</span>
        </span>
        <Button
          variant="solid"
          :label="label"
          :loading="loading"
          :disabled="disabled"
          @click="add"
        >
          <template #prefix><LucideDownload class="size-4" /></template>
        </Button>
      </div>
    </template>
  </div>
</template>

<script setup>
// Contacts from a CSV or Excel file: pick it, say which column holds what, add.
import LucideDownload from '~icons/lucide/download'
import LucideUpload from '~icons/lucide/upload'
import { Button, FileUploader, FormControl, call, toast } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'

defineProps({
  label: { type: String, default: () => __('Add to list') },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
})
// the file and its columns, as the arguments of `preview_file_import`
const emit = defineEmits(['add'])

const API = 'msuite_campaigns.audience.api.v1.recipient_list'
const file = ref(null)
const preview = ref(null)
const columns = reactive({ name_column: '', phone_column: '', email_column: '' })
const columnOptions = computed(() => [
  { label: '', value: '' },
  ...(preview.value?.columns || []).map((c) => ({ label: c, value: c })),
])

async function onUploaded(uploaded) {
  file.value = uploaded
  preview.value = null
  try {
    const found = await call(`${API}.preview_file`, { file_url: uploaded.file_url })
    for (const key of Object.keys(columns)) columns[key] = found[key]
    preview.value = found
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not read the file'))
  }
}

function add() {
  if (!columns.phone_column && !columns.email_column)
    return toast.error(__('Pick a phone column or an email column.'))
  emit('add', {
    file_url: file.value.file_url,
    ...columns,
    // Every column, the name, email and phone ones included, so a template
    // can use any column header as a variable, such as {{ Name }}.
    data_columns: JSON.stringify(preview.value.columns || []),
  })
}
</script>
