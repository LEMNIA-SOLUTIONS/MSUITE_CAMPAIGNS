<template>
  <LayoutHeader v-if="!addOnly">
    <template #left-header>
      <div class="flex items-center gap-2">
        <Breadcrumbs :items="breadcrumbs" />
        <Badge v-if="isNew || dirty" variant="subtle" :label="__('Not saved')" />
      </div>
    </template>
    <template #right-header>
      <Button
        v-if="!isNew"
        theme="red"
        :label="__('Delete')"
        :disabled="Boolean(busy)"
        @click="confirmDelete"
      />
      <Button
        v-if="!isNew"
        :label="__('Validate contacts')"
        :loading="busy === 'validate'"
        :disabled="Boolean(busy) || dirty"
        :tooltip="dirty ? __('Save first') : ''"
        @click="validateContacts"
      />
      <Button
        variant="solid"
        :label="saveLabel"
        :loading="busy === 'save'"
        :disabled="Boolean(busy)"
        @click="save"
      />
    </template>
  </LayoutHeader>

  <component :is="addOnly ? AddContactsDialog : 'div'" class="flex-1 overflow-y-auto">
    <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
      <LoadingIndicator class="size-5" />
    </div>

    <div v-else class="flex flex-col gap-4" :class="!addOnly && 'px-6 py-5'">
      <!-- main column -->
      <div class="flex flex-col gap-4">
        <div v-if="!addOnly" class="flex flex-col gap-1.5">
          <label class="text-sm text-ink-gray-6">
            {{ __('List name') }} <span class="text-ink-red-3">*</span>
          </label>
          <TextInput
            v-model="doc.list_name"
            size="xl"
            :placeholder="__('e.g. Diwali leads')"
          />
        </div>

        <!-- Add contacts -->
        <component :is="addOnly ? 'div' : Panel" class="flex flex-col gap-4" v-bind="addOnly ? {} : { step: 1, title: __('Add contacts') }">
          <div class="flex gap-1 rounded-lg bg-surface-gray-2 p-1">
            <button
              v-for="tab in SOURCE_TABS"
              :key="tab.source"
              type="button"
              class="flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-base"
              :class="
                doc.source === tab.source
                  ? 'bg-surface-gray-5 font-medium text-ink-gray-9 shadow-sm'
                  : 'text-ink-gray-6 hover:bg-surface-gray-3 hover:text-ink-gray-8'
              "
              @click="doc.source = tab.source"
            >
              <component :is="tab.icon" class="size-4" />
              {{ __(tab.label) }}
            </button>
          </div>

          <!-- From records -->
          <template v-if="doc.source === DOCTYPE_IMPORT">
            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Link
                :modelValue="doc.doctype_to_import"
                doctype="DocType"
                :label="__('Records')"
                :placeholder="__('e.g. CRM Lead')"
                @update:modelValue="setImportDoctype"
              />
            </div>

            <div v-if="doc.doctype_to_import" class="flex flex-col gap-2">
              <div class="text-base font-medium text-ink-gray-8">{{ __('Which field holds…') }}</div>
              <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
                <FormControl
                  v-model="doc.name_field"
                  type="select"
                  :label="__('Name')"
                  :options="fieldOptions"
                />
                <FormControl
                  v-model="doc.email_field"
                  type="select"
                  :label="__('Email')"
                  :options="fieldOptions"
                />
                <FormControl
                  v-model="doc.phone_field"
                  type="select"
                  :label="__('Phone')"
                  :options="fieldOptions"
                />
              </div>
              <div
                v-if="noContactFields"
                class="rounded-lg bg-surface-amber-1 px-3 py-2 text-sm text-ink-amber-3"
              >
                {{ __('No phone or email field was found on {0}. Pick one above, or choose records that have one, like CRM Lead or Contact.', [__(doc.doctype_to_import)]) }}
              </div>
            </div>

            <template v-if="doc.doctype_to_import">
              <div class="flex flex-col gap-2 border-t border-outline-gray-2 pt-4">
                <div class="text-base font-medium text-ink-gray-8">{{ __('Only records where') }}</div>
                <div
                  v-for="(filter, idx) in filters"
                  :key="idx"
                  class="grid items-center gap-2"
                  :class="
                    filters.length > 1
                      ? 'grid-cols-[1.75rem_minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,2fr)_auto]'
                      : 'grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,2fr)_auto]'
                  "
                >
                  <span v-if="filters.length > 1" class="text-base text-ink-gray-6">{{ joinWord(idx) }}</span>
                  <FormControl
                    :modelValue="filter.field"
                    type="select"
                    :options="fieldOptions"
                    @update:modelValue="(v) => setFilterField(filter, v)"
                  />
                  <FormControl
                    v-model="filter.operator"
                    type="select"
                    :options="operatorsFor(filter.field)"
                  />
                  <div v-if="['is set', 'is not set'].includes(filter.operator)" />
                  <FormControl
                    v-else-if="valueOptions(filter.field)"
                    v-model="filter.value"
                    type="select"
                    :options="valueOptions(filter.field)"
                  />
                  <Link
                    v-else-if="fieldMeta(filter.field)?.fieldtype === 'Link'"
                    v-model="filter.value"
                    :doctype="fieldMeta(filter.field).options"
                    :placeholder="__('Value')"
                  />
                  <FormControl
                    v-else-if="['Date', 'Datetime'].includes(fieldMeta(filter.field)?.fieldtype)"
                    v-model="filter.value"
                    type="date"
                  />
                  <FormControl v-else v-model="filter.value" :placeholder="__('Value')" />
                  <Button variant="ghost" :aria-label="__('Remove')" @click="filters.splice(idx, 1)">
                    <LucideX class="size-4" />
                  </Button>
                </div>
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="flex items-center gap-1.5 rounded-lg border border-dashed border-outline-gray-3 px-3 py-1.5 text-base text-ink-gray-8 hover:bg-surface-gray-2"
                    @click="filters.push({ field: '', operator: '=', value: '' })"
                  >
                    <LucidePlus class="size-4" />
                    {{ __('Add filter') }}
                  </button>
                  <span v-if="!filters.length" class="text-base text-ink-gray-6">
                    {{ __('No filter, so every {0} is included', [__(doc.doctype_to_import)]) }}
                  </span>
                  <span v-else-if="filters.some((_, idx) => isAlternative(idx))" class="text-base text-ink-gray-6">
                    {{ __('Same field: any of the values matches. Different fields: all must match.') }}
                  </span>
                </div>
              </div>

              <MessageActivityFilter v-model="messageActivity" />

              <div class="flex flex-col gap-2">
                <div class="text-base font-medium text-ink-gray-8">
                  {{ __('Extra data to keep') }}
                  <span class="font-normal text-ink-gray-5">· {{ __('optional, for template variables') }}</span>
                </div>
                <div v-if="dataFields.length" class="flex flex-wrap gap-2">
                  <span
                    v-for="field in dataFields"
                    :key="field"
                    class="flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
                  >
                    {{ fieldLabel(field) }}
                    <Button
                      variant="ghost"
                      size="sm"
                      :aria-label="__('Remove')"
                      @click="dataFields.splice(dataFields.indexOf(field), 1)"
                    >
                      <LucideX class="size-3" />
                    </Button>
                  </span>
                </div>
                <FormControl
                  type="select"
                  :modelValue="''"
                  :options="[{ label: __('+ Add field'), value: '' }, ...fieldOptions.filter((o) => o.value && !dataFields.includes(o.value))]"
                  @update:modelValue="(v) => v && dataFields.push(v)"
                />
              </div>

              <div
                class="flex items-center justify-between gap-3 rounded-lg border border-outline-gray-2 bg-surface-gray-1 px-4 py-3"
              >
                <span v-if="countError" class="text-base text-ink-red-7" role="alert">{{ countError }}</span>
                <span v-else class="text-base text-ink-gray-7">
                  {{ __('Matching records') }}:
                  <span class="font-semibold text-ink-gray-9">{{ matchCount ?? '…' }}</span>
                </span>
                <Button
                  variant="solid"
                  :label="__('Add to list')"
                  :loading="busy === 'import'"
                  :disabled="Boolean(busy) || matchCount === 0"
                  @click="importFromRecords"
                >
                  <template #prefix><LucideDownload class="size-4" /></template>
                </Button>
              </div>
            </template>
          </template>

          <!-- From a file -->
          <template v-else-if="doc.source === CSV_UPLOAD">
            <FileUploader :fileTypes="['.csv', '.xlsx', '.xls']" @success="onFileUploaded">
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

            <template v-if="filePreview">
              <div class="text-base font-medium text-ink-gray-8">{{ __('Which column holds…') }}</div>
              <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
                <FormControl
                  v-model="fileColumns.name_column"
                  type="select"
                  :label="__('Name')"
                  :options="columnOptions"
                />
                <FormControl
                  v-model="fileColumns.email_column"
                  type="select"
                  :label="__('Email')"
                  :options="columnOptions"
                />
                <FormControl
                  v-model="fileColumns.phone_column"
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
                  <span class="font-semibold text-ink-gray-9">{{ filePreview.total_rows }}</span>
                </span>
                <Button
                  variant="solid"
                  :label="__('Add to list')"
                  :loading="busy === 'import'"
                  :disabled="Boolean(busy)"
                  @click="importFromFile"
                >
                  <template #prefix><LucideDownload class="size-4" /></template>
                </Button>
              </div>
            </template>
          </template>

          <!-- By hand -->
          <template v-else>
            <div class="grid items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
              <FormControl v-model="manual.full_name" :label="__('Name')" @keydown.enter.prevent="addManual" />
              <FormControl
                v-model="manual.raw_email"
                type="email"
                :label="__('Email')"
                :error="manualEmailError"
                @keydown.enter.prevent="addManual"
              />
              <FormControl
                v-model="manual.raw_phone"
                type="tel"
                :label="__('Phone')"
                :error="manualPhoneError"
                @keydown.enter.prevent="addManual"
              />
              <!-- level with the fields, below their labels -->
              <Button class="md:mt-[1.375rem]" :label="__('Add to list')" :loading="addingManual" @click="addManual">
                <template #prefix><LucidePlus class="size-4" /></template>
              </Button>
            </div>
          </template>
        </component>

        <Panel v-if="!addOnly" :title="__('Details')">
          <template #badge>
            <span class="ml-1 text-base font-normal text-ink-gray-5">· {{ __('optional') }}</span>
          </template>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <FormControl
              v-model="doc.description"
              type="textarea"
              :rows="3"
              :label="__('Description')"
              :placeholder="__('Who is in this list and why')"
            />
            <FormControl
              v-model="doc.default_region"
              :label="__('Default phone country')"
              :placeholder="__('e.g. IN')"
            />
          </div>
        </Panel>

        <!-- Contacts in this list -->
        <Panel v-if="!addOnly" :step="2" :title="__('Contacts in this list')" flush>
          <template #badge>
            <span class="ml-1 font-normal text-ink-gray-5">· {{ doc.contacts.length }}</span>
          </template>
          <template #aside>
            <TextInput
              v-if="doc.contacts.length"
              v-model="search"
              class="w-60"
              :placeholder="__('Search contacts')"
            >
              <template #prefix><LucideSearch class="size-4 text-ink-gray-5" /></template>
            </TextInput>
          </template>

          <div v-if="!doc.contacts.length" class="flex flex-col items-center gap-3 px-5 py-10">
            <span class="flex size-11 items-center justify-center rounded-full bg-surface-gray-3">
              <LucideUsers class="size-5 text-ink-gray-7" />
            </span>
            <span class="text-base font-medium text-ink-gray-9">{{ __('No contacts yet') }}</span>
          </div>
          <template v-else>
            <div
              class="grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] gap-3 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6"
            >
              <span>{{ __('Name') }}</span>
              <span>{{ __('Email') }}</span>
              <span>{{ __('Phone') }}</span>
              <span class="w-7" />
            </div>
            <div
              v-for="contact in shownContacts"
              :key="contact._key"
              class="grid grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,2fr)_auto] items-center gap-3 border-b border-outline-gray-1 px-5 py-2 text-base text-ink-gray-8 last:border-b-0"
            >
              <span class="truncate">{{ contact.full_name || '—' }}</span>
              <span class="flex min-w-0 items-center gap-2">
                <span class="truncate">{{ contact.email_normalized || contact.raw_email || '—' }}</span>
                <span
                  v-if="contact.raw_email && contact.email_status"
                  class="shrink-0"
                  :title="emailBadge(contact).hint"
                >
                  <Badge
                    variant="subtle"
                    size="sm"
                    :theme="emailBadge(contact).theme"
                    :label="emailBadge(contact).label"
                  />
                </span>
                <span
                  v-if="contact.raw_email && contact.unsubscribed_email"
                  class="shrink-0"
                  :title="__('Unsubscribed from email: broadcasts skip this address.')"
                >
                  <Badge variant="subtle" size="sm" theme="red" :label="__('Unsubscribed')" />
                </span>
              </span>
              <span class="flex min-w-0 items-center gap-2">
                <span class="truncate">{{ contact.phone_e164 || contact.raw_phone || '—' }}</span>
                <span v-if="contact.raw_phone && contact.phone_status" class="shrink-0" :title="phoneHint(contact)">
                  <Badge
                    variant="subtle"
                    size="sm"
                    :theme="PHONE_THEMES[contact.phone_status] || 'gray'"
                    :label="__(contact.phone_status)"
                  />
                </span>
              </span>
              <Button variant="ghost" :aria-label="__('Remove')" @click="removeContact(contact)">
                <LucideTrash2 class="size-4" />
              </Button>
            </div>
            <p v-if="!filteredContacts.length" class="px-5 py-4 text-base text-ink-gray-5">
              {{ __('No one matches your search.') }}
            </p>
            <button
              v-if="filteredContacts.length > shownContacts.length"
              type="button"
              class="w-full border-t border-outline-gray-1 py-2 text-sm text-ink-gray-7 hover:bg-surface-gray-1"
              @click="visible += PAGE"
            >
              {{ __('Show more ({0} left)', [filteredContacts.length - shownContacts.length]) }}
            </button>
          </template>
        </Panel>
      </div>

    </div>
  </component>
</template>

<script setup>
// A step-by-step Recipient List form for CRM, in place of the doctype's tables:
// add contacts from CRM records, a file or by hand, review them, and name the
// list. Loads and saves through Frappe's document API; imports are previewed
// by msuite_campaigns and only kept when the list is saved.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { confirmDeleteRecord } from '@/utils/deleteRecord'
import Link from '@/components/Controls/Link.vue'
import MessageActivityFilter from '@/components/MessageActivityFilter.vue'
import { Panel } from '@/components/FormBlocks.js'
import LucideDatabase from '~icons/lucide/database'
import LucideDownload from '~icons/lucide/download'
import LucideFileSpreadsheet from '~icons/lucide/file-spreadsheet'
import LucidePlus from '~icons/lucide/plus'
import LucideSearch from '~icons/lucide/search'
import LucideTrash2 from '~icons/lucide/trash-2'
import LucideUpload from '~icons/lucide/upload'
import LucideUserPlus from '~icons/lucide/user-plus'
import LucideUsers from '~icons/lucide/users'
import LucideX from '~icons/lucide/x'
import {
  Badge,
  Breadcrumbs,
  Dialog,
  FileUploader,
  FormControl,
  LoadingIndicator,
  TextInput,
  call,
  dayjs,
  toast,
} from 'frappe-ui'
import { computed, h, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { checkPhone } from '@/utils/phoneCheck'
import { useLeaveGuard } from '@/composables/useLeaveGuard'

const props = defineProps({
  docname: { type: String, required: true },
  // from CRM's record page of a saved list: only "Add contacts", in a dialog. What is added is saved at once.
  addOnly: { type: Boolean, default: false },
})
const emit = defineEmits(['changed'])

const dialogOpen = ref(true)
const AddContactsDialog = (_, { slots }) =>
  h(
    Dialog,
    {
      open: dialogOpen.value,
      title: __('Add contacts'),
      size: '3xl',
      'onUpdate:open': (value) => (dialogOpen.value = value),
    },
    { default: slots.default },
  )
AddContactsDialog.inheritAttrs = false

const DOCTYPE = 'Recipient List'
const API = 'msuite_campaigns.audience.api.v1.recipient_list'
const DOCTYPE_IMPORT = 'DocType Import'
const CSV_UPLOAD = 'CSV Upload'
const MANUAL = 'Manual'
const PAGE = 50

const SOURCE_TABS = [
  { source: DOCTYPE_IMPORT, label: 'From records', icon: LucideDatabase },
  { source: CSV_UPLOAD, label: 'Upload a file', icon: LucideFileSpreadsheet },
  { source: MANUAL, label: 'Add by hand', icon: LucideUserPlus },
]

const OPERATORS = [
  { label: 'equals', value: '=' },
  { label: 'not equals', value: '!=' },
  { label: 'contains', value: 'like' },
  { label: 'does not contain', value: 'not like' },
  { label: 'greater than', value: '>' },
  { label: 'less than', value: '<' },
  { label: 'is set', value: 'is set' },
  { label: 'is not set', value: 'is not set' },
]

const PHONE_THEMES = { Valid: 'green', Invalid: 'red', Unparseable: 'red', Pending: 'gray' }
// Million Verifier's verdicts. `error` is not a verdict: it means the check
// service gave no answer, so the address is shown as not checked, not as bad.
const EMAIL_BADGES = {
  ok: { label: 'Valid', theme: 'green', hint: 'The mailbox exists and accepts email.' },
  catch_all: {
    label: 'Catch-all',
    theme: 'orange',
    hint: 'The domain accepts every address, so this mailbox cannot be confirmed.',
  },
  unknown: { label: 'Unknown', theme: 'gray', hint: 'The mail server did not confirm this mailbox.' },
  disposable: { label: 'Disposable', theme: 'red', hint: 'A throwaway address. It is not sent to.' },
  invalid: { label: 'Invalid', theme: 'red', hint: 'This address cannot receive email. It is not sent to.' },
  error: { label: 'Not checked', theme: 'gray', hint: 'The email check service did not answer. Validate again later.' },
  Pending: { label: 'Pending', theme: 'gray', hint: 'Not checked yet. Click Validate contacts.' },
}

// The email badge explains the email result only. The contact's validation_error
// is shared with the phone check, so it belongs to the phone badge.
function emailBadge(contact) {
  const badge = EMAIL_BADGES[contact.email_status] || { label: contact.email_status, theme: 'gray' }
  return { label: __(badge.label), theme: badge.theme, hint: badge.hint ? __(badge.hint) : '' }
}

// validation_error reads "Phone: ...; Email: ...": show the phone part only.
function phoneHint(contact) {
  if (!contact.phone_status || contact.phone_status === 'Valid') return ''
  const phonePrefix = `${__('Phone: {0}', ['']).trim()}`
  const parts = (contact.validation_error || '').split('; ')
  const phone = parts.find((p) => p.startsWith(phonePrefix))
  return phone ? phone.slice(phonePrefix.length).trim() : parts.length === 1 ? parts[0] : ''
}

const router = useRouter()
const isNew = computed(() => props.docname === 'new')

function confirmDelete() {
  confirmDeleteRecord({
    name: props.docname,
    label: doc.list_name || props.docname,
    method: 'msuite_campaigns.audience.api.v1.recipient_list.bulk_delete_recipient_lists',
    note: 'The list and its contacts are deleted. This cannot be undone.',
    unlinkNote: 'Broadcasts or automations still use this list. They are kept, but they will no longer have a recipient list, so a draft broadcast or automation step needs a new one before it can send. A broadcast that is sending keeps its list. This cannot be undone.',
    onDeleted: () => router.push({ name: 'Recipient Lists' }),
  })
}
const loading = ref(true)
const busy = ref('')
const dirty = ref(false)
useLeaveGuard(() => dirty.value && !props.addOnly)
const search = ref('')
const visible = ref(PAGE)
const fieldOptions = ref([])
const importFields = ref([])
const file = ref(null)
const filePreview = ref(null)
const fileColumns = reactive({ name_column: '', phone_column: '', email_column: '' })
const manual = reactive({ full_name: '', raw_phone: '', raw_email: '' })
const manualEmailError = ref('')
const manualPhoneError = ref('')
const addingManual = ref(false)
watch(() => manual.raw_email, () => (manualEmailError.value = ''))

// One plain address: no spaces, commas or angle brackets, a dot in the domain.
// The server applies the same rule and marks a malformed address invalid.
const EMAIL_PATTERN = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/
function isEmail(value) {
  return EMAIL_PATTERN.test(value)
}
const filters = ref([])
const messageActivity = ref({})
const dataFields = ref([])

// The list as loaded, so saving keeps every field this form does not show.
let savedDoc = null
let keySeq = 0

const doc = reactive({
  list_name: '',
  description: '',
  source: DOCTYPE_IMPORT,
  default_region: '',
  total_contacts: 0,
  valid_phone_count: 0,
  valid_email_count: 0,
  last_validated_at: '',
  doctype_to_import: 'CRM Lead',
  phone_field: '',
  email_field: '',
  name_field: '',
  contacts: [],
})
watch(() => [manual.raw_phone, doc.default_region], () => (manualPhoneError.value = ''))

const breadcrumbs = computed(() => [
  { label: __('Recipients'), route: { name: 'Recipient Lists' } },
  { label: isNew.value ? __('New Recipient List') : doc.list_name || props.docname },
])

const columnOptions = computed(() => [
  { label: __('None'), value: '' },
  ...(filePreview.value?.columns || []).map((c) => ({ label: c, value: c })),
])

const filteredContacts = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return doc.contacts
  return doc.contacts.filter((c) =>
    [c.full_name, c.raw_phone, c.phone_e164, c.raw_email, c.email_normalized]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q)),
  )
})

const shownContacts = computed(() => filteredContacts.value.slice(0, visible.value))

const saveLabel = computed(() => (isNew.value ? __('Create list') : __('Save list')))

// How many records the chosen doctype and filters match.
const matchCount = ref(null)
const countError = ref('')
let countTimer = null
// Everything the count depends on. The message activity is looked up by address.
const countInput = computed(() =>
  JSON.stringify([
    doc.source,
    doc.doctype_to_import,
    filters.value,
    messageActivity.value,
    messageActivity.value.channel && [doc.email_field, doc.phone_field, doc.default_region],
  ]),
)
watch(
  countInput,
  () => {
    clearTimeout(countTimer)
    matchCount.value = null
    countError.value = ''
    if (doc.source !== DOCTYPE_IMPORT || !doc.doctype_to_import) return
    countTimer = setTimeout(countMatches, 400)
  },
  { immediate: true },
)

async function countMatches() {
  const doctype = doc.doctype_to_import
  const asked = countInput.value
  const byActivity = Boolean(messageActivity.value.channel)
  try {
    const count = byActivity
      ? await call(`${API}.count_doctype_import`, { doc: JSON.stringify({ ...formState(), contacts: [] }) })
      : await call(`${API}.count_matching_records`, { doctype, filters: JSON.stringify(filtersToSave()) })
    if (asked === countInput.value) matchCount.value = count
  } catch (err) {
    // such as a channel whose account was disconnected: the import gives the same reason
    if (byActivity && asked === countInput.value) countError.value = err.messages?.[0] || ''
  }
}

// "Not saved" once the name or details change too.
watch(
  () => [doc.list_name, doc.description, doc.default_region],
  () => {
    if (loading.value) return
    const saved = savedDoc || {}
    if (['list_name', 'description', 'default_region'].some((k) => (doc[k] || '') !== (saved[k] || '')))
      dirty.value = true
  },
)

watch(search, () => (visible.value = PAGE))

function formatTime(value) {
  return value ? dayjs(value).format('D MMM YYYY, h:mm a') : ''
}

function fieldLabel(fieldname) {
  return fieldOptions.value.find((o) => o.value === fieldname)?.label || fieldname
}

function withKey(contact) {
  return { ...contact, _key: contact.name || `new-${keySeq++}` }
}

function parseJson(value, fallback) {
  if (!value) return fallback
  if (typeof value !== 'string') return value
  try {
    return JSON.parse(value) ?? fallback
  } catch {
    return fallback
  }
}

// Saved filters are a dict ({field: value}) or a list of [doctype, field, op, value].
function filtersFromSaved(value) {
  const saved = parseJson(value, [])
  if (Array.isArray(saved)) {
    return saved
      .filter((f) => Array.isArray(f) && f.length >= 3)
      .map((f) => {
        const [field, operator, filterValue] = f.length >= 4 ? f.slice(1) : f
        return { field, operator, value: filterValue ?? '' }
      })
  }
  return Object.entries(saved).map(([field, v]) =>
    Array.isArray(v)
      ? { field, operator: v[0], value: v[1] ?? '' }
      : { field, operator: '=', value: v },
  )
}

function filtersToSave() {
  return filters.value
    .filter((f) => f.field && f.operator)
    .map((f) => {
      if (f.operator === 'is set') return [doc.doctype_to_import, f.field, 'is', 'set']
      if (f.operator === 'is not set') return [doc.doctype_to_import, f.field, 'is', 'not set']
      const value = f.operator.includes('like') && !String(f.value).includes('%')
        ? `%${f.value}%`
        : f.value
      return [doc.doctype_to_import, f.field, f.operator, value]
    })
}

// "Any" channel is no filter, and the server refuses the other values without a channel.
function activityToSave() {
  return messageActivity.value.channel ? JSON.stringify(messageActivity.value) : ''
}

function applyDoc(loaded) {
  savedDoc = loaded
  for (const key of Object.keys(doc)) {
    if (loaded[key] !== undefined && loaded[key] !== null) doc[key] = loaded[key]
  }
  doc.contacts = (loaded.contacts || []).map(withKey)
  if (!doc.source || doc.source === 'Segment') doc.source = MANUAL
  filters.value = filtersFromSaved(loaded.import_filters).map((f) =>
    f.operator === 'is' ? { ...f, operator: f.value === 'set' ? 'is set' : 'is not set', value: '' } : f,
  )
  messageActivity.value = parseJson(loaded.message_activity, {})
  dataFields.value = parseJson(loaded.data_fields, [])
  dirty.value = false
}

async function load() {
  if (!isNew.value) {
    try {
      applyDoc(await call('frappe.client.get', { doctype: DOCTYPE, name: props.docname }))
    } catch (err) {
      toast.error(err.messages?.[0] || __('Could not load the list'))
    }
  }
  loading.value = false
}

load()

watch(
  () => doc.doctype_to_import,
  async (doctype) => {
    fieldOptions.value = []
    importFields.value = []
    if (!doctype) return
    const fields = await call('crm.api.doc.get_fields', { doctype })
    // a quicker later pick of another doctype wins
    if (doctype !== doc.doctype_to_import) return
    importFields.value = fields
    fieldOptions.value = [
      { label: '', value: '' },
      { label: __('ID (name)'), value: 'name' },
      ...fields.map((f) => ({
        label: `${__(f.label || f.fieldname)} (${f.fieldname})`,
        value: f.fieldname,
      })),
    ]
    guessFields(fields)
  },
  { immediate: true },
)

// How to spot the phone, email and name fields of any doctype: by field
// type, then by the usual fieldnames, then by a word in the fieldname.
const GUESSES = {
  phone_field: {
    test: (f) => f.fieldtype === 'Phone' || f.options === 'Phone',
    names: ['mobile_no', 'phone', 'mobile', 'phone_no', 'whatsapp_no'],
    words: ['mobile', 'phone', 'whatsapp', 'contact_no'],
  },
  email_field: {
    test: (f) => f.options === 'Email',
    names: ['email_id', 'email', 'email_address'],
    words: ['email'],
  },
  name_field: {
    test: () => false,
    names: ['lead_name', 'full_name', 'contact_name', 'customer_name', 'first_name', 'title'],
    words: ['name', 'title'],
  },
}

const TEXT_TYPES = ['Data', 'Small Text', 'Text', 'Phone', 'Link', 'Dynamic Link']

// Pick likely phone, email and name fields for a newly chosen doctype,
// keeping any pick that still exists on it.
function guessFields(fields) {
  const fieldnames = fields.map((f) => f.fieldname)
  const textFields = fields.filter((f) => TEXT_TYPES.includes(f.fieldtype))
  for (const [key, guess] of Object.entries(GUESSES)) {
    if (doc[key] && (doc[key] === 'name' || fieldnames.includes(doc[key]))) continue
    doc[key] =
      textFields.find(guess.test)?.fieldname ||
      guess.names.find((n) => fieldnames.includes(n)) ||
      textFields.find((f) => guess.words.some((w) => f.fieldname.includes(w)))?.fieldname ||
      ''
  }
}

const noContactFields = computed(
  () =>
    doc.source === DOCTYPE_IMPORT &&
    importFields.value.length > 0 &&
    !doc.phone_field &&
    !doc.email_field,
)

function fieldMeta(fieldname) {
  return importFields.value.find((f) => f.fieldname === fieldname)
}

const TEXT_OPERATORS = ['like', 'not like']
const RANGE_OPERATORS = ['>', '<']

// Only the comparisons that make sense for the field's type.
function operatorsFor(fieldname) {
  const type = fieldMeta(fieldname)?.fieldtype
  return OPERATORS.filter((o) => {
    if (['Select', 'Check', 'Link'].includes(type)) return !RANGE_OPERATORS.includes(o.value) && !TEXT_OPERATORS.includes(o.value)
    if (['Int', 'Float', 'Currency', 'Percent', 'Date', 'Datetime'].includes(type)) return !TEXT_OPERATORS.includes(o.value)
    return !RANGE_OPERATORS.includes(o.value)
  })
}

// Two of these on one field match either value. The server joins the filters the
// same way, in audience/services/import_filters.py.
const EITHER_OPERATORS = ['=', 'like', 'is not set']

function isAlternative(idx) {
  const { field, operator } = filters.value[idx]
  return (
    Boolean(field) &&
    EITHER_OPERATORS.includes(operator) &&
    filters.value.slice(0, idx).some((f) => f.field === field && EITHER_OPERATORS.includes(f.operator))
  )
}

// The word before a filter row: how it is joined to the rows above.
function joinWord(idx) {
  if (!idx) return ''
  return isAlternative(idx) ? __('or') : __('and')
}

// A Select or Check field is filtered by picking one of its values.
function valueOptions(fieldname) {
  const field = fieldMeta(fieldname)
  if (field?.fieldtype === 'Check') {
    return [{ label: __('Yes'), value: '1' }, { label: __('No'), value: '0' }]
  }
  if (field?.fieldtype === 'Select' && field.options) {
    return field.options.split('\n').filter(Boolean).map((o) => ({ label: __(o), value: o }))
  }
  return null
}

function setFilterField(filter, fieldname) {
  filter.field = fieldname
  filter.value = ''
  if (!operatorsFor(fieldname).some((o) => o.value === filter.operator)) filter.operator = '='
}

function setImportDoctype(doctype) {
  doc.doctype_to_import = doctype || ''
  doc.phone_field = ''
  doc.email_field = ''
  doc.name_field = ''
  filters.value = []
  dataFields.value = []
}

// The form state the import preview checks new contacts against.
function formState() {
  return {
    ...(savedDoc || {}),
    ...doc,
    doctype: DOCTYPE,
    import_filters: JSON.stringify(filtersToSave()),
    message_activity: activityToSave(),
    data_fields: JSON.stringify(dataFields.value),
    contacts: doc.contacts.map(({ _key, ...c }) => c),
  }
}

// In the dialog, what was added is saved at once, and the page behind it shows it.
async function saveAdded({ close = false } = {}) {
  const saved = await call('frappe.client.save', { doc: buildDoc() })
  applyDoc(saved)
  emit('changed')
  if (close) dialogOpen.value = false
}

async function appendContacts({ contacts = [], skipped = 0 }) {
  const before = [...doc.contacts]
  doc.contacts.push(...contacts.map(withKey))
  if (contacts.length) dirty.value = true
  if (props.addOnly && contacts.length) {
    try {
      await saveAdded({ close: true })
    } catch (err) {
      doc.contacts = before
      throw err
    }
  }
  const message = __('{0} contact(s) added', [contacts.length]) +
    (skipped ? ` · ${__('{0} skipped (empty or already in the list)', [skipped])}` : '')
  contacts.length ? toast.success(message) : toast.warning(message)
  // a bad address is marked Invalid as it is added: say how many
  const invalidEmails = contacts.filter((c) => c.email_status === 'invalid').length
  const invalidPhones = contacts.filter((c) => c.raw_phone && ['Invalid', 'Unparseable'].includes(c.phone_status)).length
  if (invalidEmails || invalidPhones)
    toast.warning(
      [
        invalidEmails && __('{0} row(s) have an invalid email address', [invalidEmails]),
        invalidPhones && __('{0} row(s) have an invalid phone number', [invalidPhones]),
      ]
        .filter(Boolean)
        .join(' · ') + ` · ${__('they are not sent to')}`,
    )
}

async function importFromRecords() {
  if (!doc.doctype_to_import) return toast.error(__('Pick the records to import from.'))
  if (!doc.phone_field && !doc.email_field)
    return toast.error(__('Pick a phone field or an email field.'))
  busy.value = 'import'
  try {
    await appendContacts(await call(`${API}.preview_doctype_import`, { doc: JSON.stringify(formState()) }))
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not import contacts'))
  } finally {
    busy.value = ''
  }
}

async function onFileUploaded(uploaded) {
  file.value = uploaded
  filePreview.value = null
  try {
    const preview = await call(`${API}.preview_file`, { file_url: uploaded.file_url })
    filePreview.value = preview
    fileColumns.name_column = preview.name_column
    fileColumns.phone_column = preview.phone_column
    fileColumns.email_column = preview.email_column
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not read the file'))
  }
}

async function importFromFile() {
  if (!fileColumns.phone_column && !fileColumns.email_column)
    return toast.error(__('Pick a phone column or an email column.'))
  busy.value = 'import'
  try {
    await appendContacts(
      await call(`${API}.preview_file_import`, {
        doc: JSON.stringify(formState()),
        file_url: file.value.file_url,
        ...fileColumns,
        // Every column, the name, email and phone ones included, so a template
        // can use any column header as a variable, such as {{ Name }}.
        data_columns: JSON.stringify(filePreview.value.columns || []),
      }),
    )
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not import contacts'))
  } finally {
    busy.value = ''
  }
}

async function addManual() {
  if (addingManual.value) return
  const contact = {
    full_name: manual.full_name.trim(),
    raw_phone: manual.raw_phone.trim(),
    raw_email: manual.raw_email.trim(),
  }
  if (!contact.raw_phone && !contact.raw_email)
    return toast.error(__('Enter a phone number or an email.'))
  if (contact.raw_email && !isEmail(contact.raw_email)) {
    manualEmailError.value = __('Enter a valid email address')
  }
  let phone = null
  if (contact.raw_phone) {
    addingManual.value = true
    const checked = await checkPhone(contact.raw_phone, doc.default_region)
    addingManual.value = false
    manualPhoneError.value = checked.error
    phone = checked.verdict
  }
  if (manualEmailError.value || manualPhoneError.value) return
  const duplicate = doc.contacts.some(
    (c) =>
      (contact.raw_phone && [c.raw_phone, c.phone_e164].some((p) => p && [contact.raw_phone, phone?.e164].includes(p))) ||
      (contact.raw_email &&
        [c.raw_email, c.email_normalized].includes(contact.raw_email.toLowerCase())),
  )
  if (duplicate) return toast.warning(__('This contact is already in the list.'))
  const phoneVerdict = phone
    ? { phone_status: phone.status, phone_e164: phone.e164, phone_country: phone.country, phone_type: phone.number_type }
    : { phone_status: 'Pending' }
  doc.contacts.push(withKey({ ...contact, ...phoneVerdict, email_status: 'Pending' }))
  dirty.value = true
  if (props.addOnly) {
    addingManual.value = true
    try {
      await saveAdded()
      toast.success(__('{0} contact(s) added', [1]))
    } catch (err) {
      doc.contacts.pop()
      toast.error(err.messages?.[0] || __('Could not save the list'))
      return
    } finally {
      addingManual.value = false
    }
  }
  Object.assign(manual, { full_name: '', raw_phone: '', raw_email: '' })
}

function removeContact(contact) {
  doc.contacts.splice(doc.contacts.indexOf(contact), 1)
  dirty.value = true
}

function buildDoc() {
  return {
    ...(savedDoc || {}),
    doctype: DOCTYPE,
    list_name: doc.list_name,
    description: doc.description,
    source: doc.source,
    default_region: doc.default_region,
    doctype_to_import: doc.doctype_to_import,
    phone_field: doc.phone_field,
    email_field: doc.email_field,
    name_field: doc.name_field,
    import_filters: JSON.stringify(filtersToSave()),
    message_activity: activityToSave(),
    data_fields: JSON.stringify(dataFields.value),
    contacts: doc.contacts.map(({ _key, ...c }, idx) => ({
      ...c,
      doctype: 'Recipient Contact',
      idx: idx + 1,
    })),
  }
}

async function save() {
  if (!doc.list_name?.trim()) return toast.error(__('Give the list a name.'))
  if (isNew.value && !doc.contacts.length) return toast.error(__('Add at least one contact.'))
  busy.value = 'save'
  try {
    const method = isNew.value ? 'frappe.client.insert' : 'frappe.client.save'
    const saved = await call(method, { doc: buildDoc() })
    applyDoc(saved)
    toast.success(isNew.value ? __('List created') : __('List saved'))
    if (isNew.value) {
      router.replace({ name: 'Recipient List', params: { docname: saved.name } })
    }
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not save the list'))
  } finally {
    busy.value = ''
  }
}

async function validateContacts() {
  busy.value = 'validate'
  try {
    const result = await call(`${API}.validate_recipient_list`, {
      recipient_list: props.docname,
      force: 1,
    })
    if (result.queued) {
      toast.info(__('Checking {0} contacts in the background.', [result.total]))
    } else {
      applyDoc(await call('frappe.client.get', { doctype: DOCTYPE, name: props.docname }))
      const email = result.summary?.email || {}
      const checked = Object.values(email).reduce((sum, n) => sum + n, 0)
      if (checked && email.error === checked) {
        toast.warning(__('The email check service is not available. Emails were not checked.'))
      } else {
        toast.success(__('Contacts checked'))
      }
    }
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not check the contacts'))
  } finally {
    busy.value = ''
  }
}
</script>
