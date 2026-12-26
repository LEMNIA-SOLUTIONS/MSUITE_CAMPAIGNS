<template>
  <LayoutHeader>
    <template #left-header>
      <div class="flex items-center gap-2">
        <Breadcrumbs :items="breadcrumbs" />
        <Badge v-if="doc && !doc.enabled" variant="subtle" theme="gray" :label="__('Disabled')" />
        <Badge v-if="dirty" variant="subtle" theme="orange" :label="__('Not saved')" />
      </div>
    </template>
    <template v-if="canWrite" #right-header>
      <template v-if="doc">
        <Button :label="doc.enabled ? __('Disable') : __('Enable')" :loading="switching" :disabled="saving || switching" @click="switchEnabled" />
        <Button v-if="perms.delete" theme="red" :label="__('Delete')" :disabled="saving || switching" @click="confirmDeleteTemplates([template], (kept) => kept.length || leaveDeleted())" />
      </template>
      <Button variant="solid" :label="__('Save')" :loading="saving" :disabled="saving || switching || (!isNew && !dirty)" @click="save" />
    </template>
  </LayoutHeader>

  <div ref="scroller" class="min-h-0 flex-1 overflow-y-auto p-5">
    <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
      <LoadingIndicator class="size-5" />
    </div>
    <ErrorMessage v-else-if="loadError" :message="loadError" />
    <TemplateLayout v-else>
      <ErrorMessage v-if="errors.save" data-error :message="errors.save" />

      <div class="grid grid-cols-2 gap-4">
        <div>
          <FormControl v-model="form.name" type="text" :label="__('Name')" :disabled="!isNew || !canWrite" required />
          <ErrorMessage v-if="errors.name" data-error class="mt-1" :message="errors.name" />
        </div>
        <FormControl v-model="form.reference_doctype" type="select" :label="__('For')" :options="forOptions" :disabled="!canWrite" />
      </div>

      <div>
        <div class="flex items-end gap-2">
          <div ref="subjectField" class="min-w-0 flex-1">
            <FormControl v-model="form.subject" type="text" :label="__('Subject')" :maxlength="SUBJECT_MAX_LENGTH" :disabled="!canWrite" required />
          </div>
          <Dropdown v-if="canWrite" :options="subjectOptions" placement="right">
            <Button variant="subtle" :label="__('Personalise')">
              <template #prefix><LucideUserPlus class="size-4" /></template>
            </Button>
          </Dropdown>
        </div>
        <div class="mt-1 flex justify-between gap-2 text-sm">
          <ErrorMessage v-if="errors.subject" data-error :message="errors.subject" />
          <span class="ml-auto text-ink-gray-5">{{ form.subject.length }} / {{ SUBJECT_MAX_LENGTH }}</span>
        </div>
      </div>

      <div>
        <FormControl
          :model-value="form.content_type"
          type="select"
          :label="__('Content Type')"
          :options="['Rich Text', 'HTML'].map((value) => ({ label: __(value), value }))"
          :disabled="!canWrite"
          @update:model-value="setContentType"
        />
        <ErrorMessage v-if="errors.content_type" class="mt-1" :message="errors.content_type" />
        <p v-else-if="pastedHtml && form.content_type === 'HTML'" class="mt-1 text-sm text-ink-gray-6">{{ __('You pasted HTML code, so the content is now HTML.') }}</p>
      </div>

      <div>
        <!-- one row of tools; Insert Button's form opens below it, full width -->
        <div class="mb-1.5 flex flex-wrap items-end gap-2">
          <span class="mr-auto text-sm text-ink-gray-6">{{ __('Content') }} <span class="text-ink-red-4">*</span></span>
          <template v-if="canWrite">
            <TemplateFileTool ref="fileTool" :can-attach="canAttach" :attached-size="attachedSize" @attach="(file) => form.attachments.push(file)" @place="placeInContent" />
            <Button size="sm" variant="subtle" :label="__('Personalise')" @click="pickFor(addToContent)">
              <template #prefix><LucideUserPlus class="size-4" /></template>
            </Button>
            <TemplateButtonTool ref="buttonTool" :editor="buttonEditor" page-preview @draft="(button) => (draftButton = button)" />
          </template>
        </div>
        <RichTextArea v-if="form.content_type === 'Rich Text'" ref="richArea" v-model="form.body" :label="__('Content')" :disabled="!canWrite" :add-picture="(file, position) => fileTool.pictureHtml(file, position)" @file="(file) => fileTool.choose(file)" @html="pasteHtml" @variable="pickFor" @button="(values) => buttonTool.edit(values)" @position="(position) => buttonTool.setPosition(position)" @preview="(html) => (draftBody = html)" />
        <textarea
          v-else
          ref="htmlArea"
          v-model="form.body"
          :disabled="!canWrite"
          :aria-label="__('Content')"
          spellcheck="false"
          class="block min-h-80 w-full rounded-lg border border-outline-gray-2 bg-surface-base p-3 font-mono text-sm text-ink-gray-8 focus:border-outline-gray-4 focus:outline-none"
          @blur="rememberCaret"
        />
        <ErrorMessage v-if="errors.body" data-error class="mt-1" :message="errors.body" />
        <div v-if="hiddenCode" class="mt-2 flex flex-wrap items-center gap-3 rounded-lg bg-surface-amber-1 px-3 py-2 text-sm text-ink-gray-8">
          <span class="min-w-0 flex-1">{{ __('This is HTML code saved as plain text, so people would see the code itself.') }}</span>
          <Button size="sm" :label="__('Turn into HTML')" @click="form.body = hiddenCode" />
        </div>
        <p v-if="unknownNames.length" class="mt-2 rounded-lg bg-surface-amber-1 px-3 py-2 text-sm text-ink-gray-8">
          {{ __('A broadcast cannot send this yet. It has no value for {0}. Choose what fills each one under Variables, and remove any used in a condition.', [unknownNames.join(', ')]) }}
        </p>
      </div>

      <EmailVariables v-if="canWrite" ref="variableList" :subject="form.subject" :body="form.body" :fields="fields" @fill="fillEverywhere" />

      <div v-if="form.attachments.length">
        <span class="mb-1.5 block text-sm text-ink-gray-6">{{ __('Attachments') }}</span>
        <ul class="flex flex-col gap-1.5">
          <li v-for="(file, idx) in form.attachments" :key="file.row_name || file.name || file.file_url" class="flex items-center gap-2 rounded-lg border border-outline-gray-2 px-3 py-2 text-base">
            <LucidePaperclip class="size-4 shrink-0 text-ink-gray-5" />
            <a v-if="file.file_url" :href="file.file_url" target="_blank" rel="noopener" class="min-w-0 truncate text-ink-gray-8 hover:underline">{{ file.file_name || file.file_url }}</a>
            <span v-else class="min-w-0 truncate text-ink-gray-8">{{ file.file_name || __('A different file for each person') }}</span>
            <span class="shrink-0 text-sm text-ink-gray-5">{{ fileSize(file.file_size) }}</span>
            <Button v-if="canWrite" class="ml-auto" size="sm" variant="ghost" :aria-label="__('Remove {0}', [file.file_name || ''])" @click="form.attachments.splice(idx, 1)">
              <LucideX class="size-4" />
            </Button>
          </li>
        </ul>
      </div>

      <template #preview>
        <EmailTemplatePreview :subject="form.subject" :body="previewBody" :fields="fields" />
      </template>
    </TemplateLayout>
    <VariablePicker
      v-model:open="picking"
      v-model:doctype="form.reference_doctype"
      :fields="fields"
      :loading="fieldsLoading"
      :error="fieldsError"
      @pick="(tag) => useVariable(tag)"
    />
  </div>
</template>

<script setup>
// One email template, with the fields of CRM's own template editor: name, what it
// is for, subject, and the content as rich text or HTML, beside a live preview.
// "new" creates one.
import EmailTemplatePreview from '@/components/EmailTemplatePreview.vue'
import EmailVariables from '@/components/EmailVariables.vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import RichTextArea from '@/components/RichTextArea.vue'
import TemplateButtonTool from '@/components/TemplateButtonTool.vue'
import TemplateFileTool from '@/components/TemplateFileTool.vue'
import TemplateLayout from '@/components/TemplateLayout.vue'
import VariablePicker from '@/components/VariablePicker.vue'
import { SUBJECT_MAX_LENGTH } from '@/templateTools.js'
import { fileSize } from '@/utils/emailFile.js'
import { fillVariable } from '@/utils/emailVariables.js'
import { useLeaveGuard } from '@/utils/leaveGuard.js'
import { isButtonTable } from '@/utils/emailButton.js'
import { codeFromRichText, dottedVariables } from '@/utils/htmlSource.js'
import { isEmptyHtml, isSimpleHtml } from '@/utils/simpleHtml.js'
import { confirmDeleteTemplates, setTemplateEnabled } from '@/utils/templateActions.js'
import { SOURCES, loadFields } from '@/utils/templateVariables.js'
import { Badge, Breadcrumbs, Dropdown, LoadingIndicator, call, toast } from 'frappe-ui'
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import LucidePaperclip from '~icons/lucide/paperclip'
import LucideUserPlus from '~icons/lucide/user-plus'
import LucideX from '~icons/lucide/x'

const props = defineProps({ docname: { type: String, required: true } })

const DOCTYPE = 'Email Template'
const FILES_API = 'msuite_email.msuite_email.api.email_templates'

const router = useRouter()
const isNew = computed(() => props.docname === 'new')
const doc = ref(null)
const form = reactive({ name: '', reference_doctype: 'CRM Lead', subject: '', content_type: 'Rich Text', body: '', attachments: [] })
const saved = ref('')
// attachments need the MSuite Email app, which sends them
const canAttach = ref(false)
const loading = ref(!isNew.value)
const loadError = ref('')
const errors = reactive({})
const saving = ref(false)
const perms = reactive({ write: isNew.value, delete: false })
const scroller = ref(null)
const htmlArea = ref(null)
const richArea = ref(null)
const fileTool = ref(null)
const variableList = ref(null)
const subjectField = ref(null)
let caret = null

const canWrite = computed(() => perms.write)
const dirty = computed(() => canWrite.value && JSON.stringify(form) !== saved.value)
const attachedSize = computed(() => form.attachments.reduce((total, file) => total + (file.file_size || 0), 0))
// The DocTypes that can fill variables, and the template's own value when it is for something else or nothing
const forOptions = computed(() => {
  const current = doc.value?.reference_doctype || ''
  const options = SOURCES.map((o) => ({ label: __(o.label), value: o.value }))
  return !doc.value || options.some((o) => o.value === current) ? options : [{ label: current || '—', value: current }, ...options]
})
const breadcrumbs = computed(() => [
  { label: __('Templates'), route: { name: 'Templates', query: { kind: 'email' } } },
  { label: isNew.value ? __('New email template') : props.docname, route: { name: 'Email Template', params: { docname: props.docname } } },
])
saved.value = JSON.stringify(form)
useLeaveGuard(dirty)

// The files sent with the template. An answer, even an empty one, means MSuite Email is installed.
let loadedFiles = []
async function loadFiles() {
  try {
    const files = await call(`${FILES_API}.get_template_attachments`, { template_name: isNew.value ? '' : props.docname })
    canAttach.value = true
    loadedFiles = files || []
  } catch {
    loadedFiles = []
  }
  return [...loadedFiles]
}

async function load() {
  if (isNew.value) return loadFiles()
  try {
    const [record, permissions, attachments] = await Promise.all([
      call('frappe.client.get', { doctype: DOCTYPE, name: props.docname }),
      call('frappe.client.get_doc_permissions', { doctype: DOCTYPE, docname: props.docname }).catch(() => null),
      loadFiles(),
    ])
    doc.value = record
    perms.write = Boolean(permissions?.permissions?.write)
    perms.delete = Boolean(permissions?.permissions?.delete)
    const body = (record.use_html ? record.response_html : record.response) || ''
    Object.assign(form, {
      name: record.name,
      subject: record.subject || '',
      reference_doctype: record.reference_doctype || '',
      body,
      content_type: record.use_html || !isRichText(body) ? 'HTML' : 'Rich Text',
      attachments,
    })
    saved.value = JSON.stringify(form)
  } catch (err) {
    loadError.value = err.messages?.[0] || __('Could not load this template')
  } finally {
    loading.value = false
  }
}
load()

// The Email Template's own fields. Only templates that are enabled can be picked in a
// broadcast, so a new one is; an existing one stays as it is.
function values() {
  const html = form.content_type === 'HTML'
  return {
    reference_doctype: form.reference_doctype,
    subject: form.subject.trim(),
    use_html: html ? 1 : 0,
    [html ? 'response_html' : 'response']: form.body,
    ...(canAttach.value ? { attachments: attachmentRows() } : {}),
    ...(isNew.value ? { enabled: 1 } : {}),
  }
}

/** Whether the rich text box can hold this HTML: a table that is not a button is a design, and stays HTML. */
function isRichText(html) {
  if (!isSimpleHtml(html)) return false
  const { body } = new DOMParser().parseFromString(html || '', 'text/html')
  return [...body.querySelectorAll('table')].every(isButtonTable)
}

// ── HTML code in the wrong place ────────────────────────────────────────────

const pastedHtml = ref(false)
// code pasted as text, also in a template saved that way
const hiddenCode = computed(() => (canWrite.value && form.content_type === 'HTML' ? codeFromRichText(form.body) : ''))
const unknownNames = computed(() => dottedVariables(form.subject, form.body))

/** HTML code pasted into the rich text box: it belongs in the HTML one. */
function pasteHtml(code) {
  const written = isEmptyHtml(form.body) ? '' : `${form.body}\n`
  form.content_type = 'HTML'
  form.body = written + code
  caret = null
  pastedHtml.value = true
}

function setContentType(type) {
  pastedHtml.value = false
  // code that was typed as text becomes the HTML it was meant to be
  if (type === 'HTML') form.body = codeFromRichText(form.body) || form.body
  delete errors.content_type
  if (type === 'Rich Text' && !isRichText(form.body)) {
    errors.content_type = __('This content has its own design, which rich text cannot keep. It stays as HTML.')
    return
  }
  form.content_type = type
  caret = null
}

// ── Variables, from the DocType the template is for ─────────────────────────

const fields = ref([])
const fieldsLoading = ref(false)
const fieldsError = ref('')
watch(
  () => form.reference_doctype,
  async (doctype) => {
    fields.value = []
    fieldsError.value = ''
    fieldsLoading.value = true
    try {
      const found = await loadFields(doctype)
      if (doctype === form.reference_doctype) fields.value = found
    } catch {
      if (doctype === form.reference_doctype) fieldsError.value = __('Could not load the fields')
    } finally {
      if (doctype === form.reference_doctype) fieldsLoading.value = false
    }
  },
  { immediate: true },
)

// the picker of the content; the subject has a short menu instead
const picking = ref(false)
let useVariable = addToContent
function pickFor(use) {
  useVariable = use
  picking.value = true
}

// The first three are known for every recipient. The others are the DocType's own
// fields, under whichever of these names it has; one it lacks is left out.
const SUBJECT_DETAILS = [
  { label: 'Full name', field: 'recipient_name' },
  { label: 'First name', field: 'first_name' },
  { label: 'Email', field: 'email_address' },
  { label: 'Phone number', oneOf: ['mobile_no', 'phone'] },
  { label: 'Organization', oneOf: ['organization', 'organization_name', 'company_name'] },
]
const subjectOptions = computed(() =>
  SUBJECT_DETAILS.map(({ label, field, oneOf }) => ({
    label: __(label),
    field: field || oneOf.find((name) => fields.value.some((f) => f.value === name)),
  }))
    .filter((detail) => detail.field)
    .map((detail) => ({ label: detail.label, onClick: () => addToSubject(`{{ ${detail.field} }}`) })),
)

// a choice in the list of variables, written where the variable stands
function fillEverywhere(variable, choice) {
  const subject = fillVariable(form.subject, variable, choice, false)
  if (subject.length > SUBJECT_MAX_LENGTH) {
    showErrors({ subject: __('That makes the subject longer than {0} characters. Shorten it first.', [SUBJECT_MAX_LENGTH]) })
    return
  }
  form.subject = subject
  form.body = fillVariable(form.body, variable, choice, true)
}

// a closing menu or dialog gives the focus back to its button first
const afterClose = (focus) => setTimeout(focus, 300)

function addToSubject(tag) {
  const input = subjectField.value?.querySelector('input')
  const at = input?.selectionStart ?? form.subject.length
  const next = form.subject.slice(0, at) + tag + form.subject.slice(at)
  if (next.length > SUBJECT_MAX_LENGTH) return
  form.subject = next
  afterClose(() => {
    input?.focus()
    input?.setSelectionRange(at + tag.length, at + tag.length)
  })
}

function addToContent(tag) {
  if (form.content_type === 'Rich Text') {
    richArea.value?.insertText(tag)
    afterClose(() => richArea.value?.focus())
    return
  }
  const at = insertHtml(tag)
  afterClose(() => {
    htmlArea.value?.focus()
    htmlArea.value?.setSelectionRange(at, at)
  })
}

/** Puts text at the caret of the HTML box, or at its end. Returns where it ends. */
function insertHtml(text) {
  const [start, end] = caret || [form.body.length, form.body.length]
  form.body = form.body.slice(0, start) + text + form.body.slice(end)
  caret = [start + text.length, start + text.length]
  return start + text.length
}

async function placeInContent(html) {
  await nextTick()
  if (form.content_type === 'Rich Text') richArea.value?.insertHtml(html)
  else insertHtml(html)
}

// Each file is a row of the template's Attachments table. A file that MSuite Email
// found on the template itself, not in the table, gets a row too.
function attachmentRows() {
  const rows = doc.value?.attachments || []
  return form.attachments.map((file) => rows.find((row) => row.name === file.row_name) || { file_url: file.file_url, file_name: file.file_name })
}

/** Links added files to the template and unlinks removed ones, after a save. */
async function syncFiles(name) {
  const kept = new Set(form.attachments.map((file) => file.file_url))
  for (const file of form.attachments) {
    if (!file.row_name && !file.name) await call(`${FILES_API}.attach_file_to_template`, { template_name: name, file_url: file.file_url, file_name: file.file_name })
  }
  // only a File has a name of its own: a removed row went with the save
  for (const file of loadedFiles) {
    if (file.name && file.name !== file.row_name && !kept.has(file.file_url)) await call(`${FILES_API}.remove_attachment_from_template`, { file_name: file.name })
  }
}

function rememberCaret(event) {
  caret = [event.target.selectionStart, event.target.selectionEnd]
}

// "Insert Button"
const buttonTool = ref(null)
const draftButton = ref(null) // the HTML of the one in the open form
const draftBody = ref(null) // rich text with that button in it

// Rich text shows it in the box itself, where it can be dragged
watch(
  () => [draftButton.value, form.content_type],
  () => {
    if (draftButton.value) richArea.value?.showDraft(draftButton.value)
    else richArea.value?.dropDraft()
  },
  { flush: 'post' },
)

// The preview also shows a button that is still being made, where it will go
const previewBody = computed(() => {
  const { body, content_type } = form
  if (!draftButton.value) return body
  if (content_type === 'Rich Text') return draftBody.value ?? body
  const [start, end] = caret || [body.length, body.length]
  return body.slice(0, start) + draftButton.value + body.slice(end)
})

const buttonEditor = {
  // rich text holds a button too: no notice about a switch to HTML
  isRichText: () => false,
  async insert(html) {
    if (form.content_type === 'Rich Text') {
      richArea.value?.keepDraft(html)
      return
    }
    const at = insertHtml(html)
    await nextTick()
    htmlArea.value?.focus()
    htmlArea.value?.setSelectionRange(at, at)
  },
}

function validate() {
  const found = {}
  if (isNew.value && !form.name.trim()) found.name = __('Give the template a name.')
  if (!form.subject.trim()) found.subject = __('Write a subject.')
  if (isEmptyHtml(form.body)) found.body = __('Write the content.')
  return found
}

// an error goes away as soon as its field is right
watch(form, () => {
  const found = validate()
  for (const key of Object.keys(errors)) if (!found[key]) delete errors[key]
})

async function showErrors(found) {
  Object.keys(errors).forEach((key) => delete errors[key])
  Object.assign(errors, found)
  await nextTick()
  scroller.value?.querySelector('[data-error]')?.scrollIntoView({ block: 'center' })
}

async function save() {
  // the button in the open form is not part of the email yet
  if (draftButton.value) {
    buttonTool.value.remind()
    return
  }
  variableList.value?.finish()
  const found = validate()
  await showErrors(found)
  if (Object.keys(found).length) return
  saving.value = true
  try {
    if (isNew.value) {
      const created = await call('frappe.client.insert', { doc: { doctype: DOCTYPE, name: form.name.trim(), ...values() } })
      // the template is there now, and its table already names the files: a failed link must not ask for a second save
      await syncFiles(created.name).catch(() => toast.error(__('Check the attachments of this template: a file could not be linked.')))
      saved.value = JSON.stringify(form)
      toast.success(__('Template saved'))
      router.replace({ name: 'Email Template', params: { docname: created.name } })
      return
    }
    const sent = JSON.stringify(form)
    // the loaded record, so a change made meanwhile by someone else is refused
    await call('frappe.client.save', { doc: { ...doc.value, ...values() } })
    await syncFiles(props.docname)
    // linking a file may save the template again: read it back for the next save
    const [record, attachments] = await Promise.all([call('frappe.client.get', { doctype: DOCTYPE, name: props.docname }), loadFiles()])
    doc.value = record
    const unchanged = JSON.stringify(form) === sent
    form.attachments = attachments
    if (unchanged) saved.value = JSON.stringify(form)
    toast.success(__('Template saved'))
  } catch (err) {
    showErrors({ save: err.messages?.[0] || __('Could not save the template') })
  } finally {
    saving.value = false
  }
}

const template = computed(() => ({ doctype: DOCTYPE, name: props.docname, label: props.docname }))
const switching = ref(false)
async function switchEnabled() {
  switching.value = true
  // the switch saves the template: the next save of this page needs that newer record
  const record = await setTemplateEnabled(template.value, !doc.value.enabled)
  if (record) doc.value = record
  switching.value = false
}

function leaveDeleted() {
  saved.value = JSON.stringify(form)
  router.push({ name: 'Templates', query: { kind: 'email' } })
}
</script>
