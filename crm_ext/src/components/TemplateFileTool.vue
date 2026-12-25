<template>
  <Button size="sm" variant="subtle" :label="__('Add file')" @click="input.click()">
    <template #prefix><LucidePaperclip class="size-3.5" /></template>
  </Button>
  <input ref="input" type="file" class="hidden" :aria-label="__('Choose a file')" @change="onChange" />

  <Dialog v-model:open="open" :title="__('Add a file')" size="md">
    <template #default>
      <div class="flex flex-col gap-4">
        <div class="flex items-center gap-3 rounded-lg bg-surface-gray-2 p-3">
          <img v-if="previewUrl" :src="previewUrl" alt="" class="size-12 shrink-0 rounded object-cover" />
          <LucideFile v-else class="size-6 shrink-0 text-ink-gray-6" />
          <div class="min-w-0">
            <p class="truncate text-base text-ink-gray-8">{{ file?.name }}</p>
            <p class="text-sm text-ink-gray-6">{{ fileSize(file?.size) }}</p>
          </div>
        </div>

        <fieldset class="flex flex-col gap-2">
          <legend class="mb-2 text-sm text-ink-gray-6">{{ __('Where should it go?') }}</legend>
          <label
            v-for="option in places"
            :key="option.value"
            class="flex cursor-pointer gap-2.5 rounded-lg border p-3"
            :class="place === option.value ? 'border-outline-gray-5 bg-surface-gray-1' : 'border-outline-gray-2'"
          >
            <input v-model="place" type="radio" name="msuite-file-place" :value="option.value" class="mt-0.5 size-4 shrink-0" />
            <span>
              <span class="block text-base font-medium text-ink-gray-8">{{ __(option.label) }}</span>
              <span class="block text-sm text-ink-gray-6">{{ __(option.hint) }}</span>
            </span>
          </label>
        </fieldset>

        <template v-if="place === 'content'">
          <FormControl
            v-model="text"
            type="text"
            :label="picture ? __('Description, shown when pictures are blocked') : __('Link text')"
          />
          <div class="flex flex-wrap gap-6">
            <div class="flex flex-col gap-1.5">
              <span class="text-sm text-ink-gray-6">{{ __('Position') }}</span>
              <div class="flex gap-1">
                <Button v-for="p in POSITIONS" :key="p.value" size="sm" :variant="position === p.value ? 'solid' : 'subtle'" :label="__(p.label)" @click="position = p.value" />
              </div>
            </div>
            <div v-if="picture" class="flex flex-col gap-1.5">
              <span class="text-sm text-ink-gray-6">{{ __('Size') }}</span>
              <div class="flex gap-1">
                <Button v-for="s in PICTURE_SIZES" :key="s.value" size="sm" :variant="size === s.value ? 'solid' : 'subtle'" :label="__(s.label)" @click="size = s.value" />
              </div>
            </div>
          </div>
        </template>

        <ErrorMessage v-if="error" :message="error" />
        <div class="flex justify-end gap-2">
          <Button :label="__('Cancel')" :disabled="busy" @click="open = false" />
          <Button variant="solid" :label="place === 'content' ? __('Place in content') : __('Attach')" :loading="busy" @click="add" />
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// Adds a file to an email template: attached to the email, or placed in its
// content where the cursor is. It is uploaded only once that is chosen, because
// a placed file must be public (inboxes load it) and an attached one stays private.
import { PICTURE_SIZES, fileSize, isPicture, placedHtml, placedUrl } from '@/utils/emailFile.js'
import { useFileUpload } from 'frappe-ui'
import { computed, onUnmounted, ref } from 'vue'
import LucideFile from '~icons/lucide/file'
import LucidePaperclip from '~icons/lucide/paperclip'

const props = defineProps({
  canAttach: { type: Boolean, default: true },
  // total size of the files attached so far
  attachedSize: { type: Number, default: 0 },
})
const emit = defineEmits(['attach', 'place'])

// Mail servers commonly refuse larger emails
const MAX_ATTACHED = 10 * 1024 * 1024
const PLACES = [
  { value: 'attach', label: 'Attach to the email', hint: 'Shows as an attachment, as in any email.' },
  { value: 'content', label: 'Place in the content', hint: 'A picture shows in the email, and you can drag it to another place. Any other file becomes a link. Anyone with the link can open it.' },
]
const POSITIONS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Centre' },
  { value: 'right', label: 'Right' },
]

const { upload } = useFileUpload()
const input = ref(null)
const open = ref(false)
const file = ref(null)
const previewUrl = ref('')
const place = ref('attach')
const text = ref('')
const position = ref('left')
const size = ref('medium')
const busy = ref(false)
const error = ref('')

const picture = computed(() => isPicture(file.value?.name))
const places = computed(() => PLACES.filter((p) => props.canAttach || p.value === 'content'))

function onChange(event) {
  const chosen = event.target.files[0]
  event.target.value = '' // the same file can be chosen again
  if (chosen) choose(chosen)
}

/** Asks where a file should go: one picked here, or dropped on the content. */
function choose(chosen) {
  dropPreview()
  file.value = chosen
  if (picture.value) previewUrl.value = URL.createObjectURL(chosen)
  // a picture is usually meant to be seen, a document to be attached
  place.value = picture.value || !props.canAttach ? 'content' : 'attach'
  text.value = fileTitle(chosen.name)
  error.value = ''
  open.value = true
}

/** Uploads a picture and gives the HTML that shows it, for one dropped where it should go. */
async function pictureHtml(picked, at) {
  const saved = await upload(picked, { private: false })
  return placedHtml({ url: placedUrl(saved.file_url), name: picked.name, text: fileTitle(picked.name), position: at, size: 'medium' })
}

const fileTitle = (name) => name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ')

defineExpose({ choose, pictureHtml })

async function add() {
  const inContent = place.value === 'content'
  error.value = ''
  if (!inContent && props.attachedSize + file.value.size > MAX_ATTACHED) {
    error.value = __('Attachments can be {0} in total. Place the file in the content instead: it becomes a link.', [fileSize(MAX_ATTACHED)])
    return
  }
  busy.value = true
  try {
    const saved = await upload(file.value, { private: !inContent })
    if (inContent) {
      emit('place', placedHtml({ url: placedUrl(saved.file_url), name: file.value.name, text: text.value, position: position.value, size: size.value }))
    } else {
      emit('attach', { file_url: saved.file_url, file_name: file.value.name, file_size: file.value.size })
    }
    open.value = false
  } catch (err) {
    error.value = err.messages?.[0] || err.message || __('Could not upload the file')
  } finally {
    busy.value = false
  }
}

function dropPreview() {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = ''
}
onUnmounted(dropPreview)
</script>
