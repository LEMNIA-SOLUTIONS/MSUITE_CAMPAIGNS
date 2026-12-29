<template>
  <LayoutHeader>
    <template #left-header>
      <div class="flex items-center gap-2">
        <Breadcrumbs :items="breadcrumbs" />
        <Badge v-if="record" variant="subtle" :theme="status.theme" :label="__(status.label)" />
        <Badge v-if="record?.msuite_disabled" variant="subtle" theme="gray" :label="__('Disabled')" />
        <Badge v-if="dirty" variant="subtle" theme="orange" :label="__('Not saved')" />
      </div>
    </template>
    <template #right-header>
      <Button v-if="needsDesk" :label="__('Open in Desk')" @click="openDesk">
        <template #suffix><LucideExternalLink class="size-4" /></template>
      </Button>
      <Button v-if="onMeta && perms.write" :label="__('Refresh from Meta')" :loading="busy === 'refresh'" :disabled="Boolean(busy)" @click="confirmRefresh" />
      <WhatsAppTemplateActions
        v-if="record"
        :record="record"
        :perms="perms"
        :disabled="Boolean(busy)"
        @switched="(disabled) => (record.msuite_disabled = disabled)"
        @deleted="leaveDeleted"
      />
      <template v-if="editable">
        <Button :label="onMeta ? __('Save') : __('Save draft')" :loading="busy === 'draft'" :disabled="Boolean(busy) || !dirty" @click="save(false)" />
        <Button variant="solid" :label="onMeta ? __('Update on Meta') : __('Send for approval')" :loading="busy === 'submit'" :disabled="Boolean(busy)" @click="submit" />
      </template>
    </template>
  </LayoutHeader>

  <div ref="scroller" class="min-h-0 flex-1 overflow-y-auto p-5">
    <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
      <LoadingIndicator class="size-5" />
    </div>
    <ErrorMessage v-else-if="loadError" :message="loadError" />
    <TemplateLayout v-else>
      <Alert v-if="readOnlyReason" theme="blue" :title="readOnlyReason" />
      <Alert v-if="record?.rejection_reason" theme="red" :title="__('Rejection / Disable Reason')" :description="record.rejection_reason" />
      <Alert v-if="record?.has_unsent_changes" theme="yellow" :title="__('Meta does not have your last changes. Choose Update on Meta to send them.')" />
      <ErrorMessage v-if="errors.save" data-error :message="errors.save" />

      <div class="fields">
        <Field :error="errors.template_name">
          <FormControl
            v-model="form.template_name"
            type="text"
            :label="__('Template Label')"
            :placeholder="__('e.g. diwali_offer')"
            :disabled="!isNew"
            :description="isNew ? __('Small letters, numbers and underscores. It cannot be changed later.') : ''"
            required
            @update:model-value="(v) => (form.template_name = cleanName(v))"
          />
        </Field>
        <Field :error="errors.whatsapp_account">
          <FormControl
            v-model="form.whatsapp_account"
            type="select"
            :label="__('WhatsApp Account')"
            :options="[{ label: __('Select an account'), value: '' }, ...accounts.map((a) => ({ label: accountLabel(a), value: a.name }))]"
            :disabled="!editable || onMeta"
            required
          />
        </Field>
        <FormControl
          v-model="form.category"
          type="select"
          :label="__('Category')"
          :options="withCurrent(CATEGORIES, form.category)"
          :disabled="!editable || form.header_type === 'PRODUCT'"
          :description="__(CATEGORIES.find((c) => c.value === form.category)?.hint || '')"
          required
        />
        <Field :error="errors.language">
          <FormControl
            v-model="form.language"
            type="select"
            :label="__('Language')"
            :options="[{ label: __('Select a language'), value: '' }, ...languages.map((l) => ({ label: l.language_name || l.name, value: l.name }))]"
            :disabled="!isNew"
            required
          />
        </Field>
        <Field v-if="!isAuth" :error="errors.template_type">
          <FormControl
            v-model="form.template_type"
            type="select"
            :label="__('Template Type')"
            :options="withCurrent(TEMPLATE_TYPES, form.template_type)"
            :disabled="!editable"
          />
        </Field>
        <FormControl :model-value="__(record ? status.label : 'Draft')" type="text" :label="__('Status')" disabled />
      </div>

      <template v-if="isAuth">
        <Section :title="__('Authentication')">
          <FormControl
            v-model="form.add_security_recommendation"
            type="checkbox"
            :label="__('Add Security Recommendation')"
            :description="__('Adds \'For your security, do not share this code\' to the message.')"
            :disabled="!editable"
          />
          <Field :error="errors.code_expiration_minutes" class="max-w-xs">
            <FormControl
              v-model="form.code_expiration_minutes"
              type="number"
              min="1"
              max="90"
              :label="__('Code Expiration (Minutes)')"
              :placeholder="__('1 to 90, or empty')"
              :disabled="!editable"
            />
          </Field>
        </Section>
      </template>

      <template v-else>
        <Section :title="__('Header')">
          <div class="fields">
            <FormControl
              v-model="form.header_type"
              type="select"
              :label="__('Header Type')"
              :options="withCurrent(HEADER_TYPES, form.header_type)"
              :disabled="!editable"
            />
            <Field v-if="form.header_type === 'TEXT'" :error="errors.header">
              <FormControl
                v-model="form.header"
                type="text"
                :label="__('Header Text')"
                :placeholder="__('e.g. Our Diwali sale')"
                :maxlength="LIMITS.header"
                :disabled="!editable"
                required
              />
            </Field>
            <Field v-else-if="fileTypes" :error="errors.sample">
              <span class="mb-1.5 block text-xs text-ink-gray-5">{{ __('Header File') }} <span class="text-ink-red-4">*</span></span>
              <FileUploader :private="false" :file-types="fileTypes.map((t) => `.${t}`)" :validate-file="checkFile" @success="(file) => (form.sample = file.file_url)">
                <template #default="{ uploading, progress, error, openFileSelector }">
                  <div class="flex items-center gap-2">
                    <Button v-if="editable" :label="uploading ? __('Uploading {0}%', [progress]) : form.sample ? __('Replace') : __('Upload a file')" :loading="uploading" @click="openFileSelector">
                      <template #prefix><LucideUpload class="size-4" /></template>
                    </Button>
                    <a v-if="form.sample" :href="fileHref" target="_blank" rel="noopener" class="min-w-0 truncate text-sm text-ink-blue-link hover:underline">{{ fileName }}</a>
                    <Button v-if="editable && form.sample" variant="ghost" :aria-label="__('Remove file')" @click="form.sample = ''"><LucideX class="size-4" /></Button>
                  </div>
                  <p class="mt-1 text-sm text-ink-gray-5">{{ __('Accepts {0}. Anyone with the link can open it.', [fileTypes.join(', ')]) }}</p>
                  <ErrorMessage v-if="error" class="mt-1" :message="String(error)" />
                </template>
              </FileUploader>
            </Field>
            <p v-else-if="form.header_type === 'LOCATION'" class="self-end text-sm text-ink-gray-6">{{ __('You choose the location when you send.') }}</p>
          </div>
          <div v-if="form.header_type === 'PRODUCT'" class="fields">
            <FormControl v-model="form.catalog_id" type="text" :label="__('Meta Product Catalog ID')" :disabled="!editable" />
            <FormControl v-model="form.thumbnail_product_retailer_id" type="text" :label="__('Thumbnail Product Retailer ID')" :disabled="!editable" />
          </div>
        </Section>

        <Section :title="__('Message')">
          <Field :error="errors.template">
            <div class="rounded-lg border border-outline-gray-2 focus-within:border-outline-gray-4">
              <div v-if="editable" class="flex items-center gap-0.5 border-b border-outline-gray-2 p-1">
                <button
                  v-for="style in STYLES"
                  :key="style.mark"
                  type="button"
                  class="grid size-7 place-items-center rounded text-ink-gray-7 hover:bg-surface-gray-2"
                  :title="__(style.label)"
                  :aria-label="__(style.label)"
                  @mousedown.prevent
                  @click="wrap(style.mark)"
                >
                  <component :is="style.icon" class="size-4" />
                </button>
                <div class="ml-auto">
                  <Dropdown :options="detailOptions" placement="right">
                    <Button size="sm" variant="subtle" :label="__('Personalise')">
                      <template #prefix><LucideUserPlus class="size-4" /></template>
                    </Button>
                  </Dropdown>
                </div>
              </div>
              <textarea
                ref="bodyArea"
                v-model="form.template"
                :disabled="!editable"
                :maxlength="LIMITS.body"
                :aria-label="__('Message Text')"
                class="block min-h-40 w-full rounded-lg border-0 bg-surface-base p-3 text-base text-ink-gray-8 focus:outline-none focus:ring-0"
                :placeholder="__('Write your message here')"
                @blur="rememberCaret"
              />
            </div>
          </Field>
          <p v-if="form.template.length > LIMITS.body - 200" class="text-sm text-ink-gray-6">
            {{ __('{0} characters left', [LIMITS.body - form.template.length]) }}
          </p>

          <div class="max-w-md">
            <Link
              :model-value="form.for_doctype"
              doctype="DocType"
              :filters="{ istable: 0, issingle: 0 }"
              :label="__('For DocType')"
              :placeholder="__('Search all DocTypes')"
              :disabled="!editable"
              @update:model-value="setDoctype"
            />
            <p class="mt-1.5 text-sm text-ink-gray-5">{{ doctypeHint }}</p>
          </div>

          <div v-if="variables.length" class="flex flex-col gap-3 rounded-lg bg-surface-gray-1 p-3">
            <p class="text-base font-medium text-ink-gray-8">{{ __('Variables') }}</p>
            <div v-for="name in variables" :key="name" class="fields">
              <Field :error="errors[`source_${name}`]">
                <FormControl
                  :model-value="name in fixed ? FIXED : sourceOf(name)"
                  type="select"
                  :label="__('Fill {0} with', [tag(name)])"
                  :options="choicesFor(name)"
                  :disabled="!editable"
                  @update:model-value="(choice) => chooseSource(name, choice)"
                />
              </Field>
              <Field :error="errors[`example_${name}`]">
                <FormControl
                  v-if="name in fixed"
                  v-model="fixed[name]"
                  type="text"
                  :label="__('Fixed text for {0}', [tag(name)])"
                  :placeholder="__('Text for everyone')"
                  :disabled="!editable"
                />
                <FormControl
                  v-else
                  v-model="examples[name]"
                  type="text"
                  :label="__('Example for {0}', [tag(name)])"
                  :placeholder="__('e.g. Priya')"
                  :disabled="!editable"
                />
              </Field>
            </div>
          </div>
        </Section>

        <Section v-if="canHaveOffer" :title="__('Limited-Time Offer')">
          <div class="fields">
            <FormControl
              v-model="offer.text"
              type="text"
              :label="__('Offer text')"
              :placeholder="__('e.g. Ends soon')"
              :maxlength="LIMITS.offer"
              :description="__('Leave empty for no offer. An offer replaces the footer.')"
              :disabled="!editable"
            />
            <div class="flex items-center"><FormControl v-if="offer.text" v-model="offer.has_expiration" type="checkbox" :label="__('Show when it ends')" :disabled="!editable" /></div>
          </div>
        </Section>

        <Section v-if="!hasOffer" :title="__('Footer')">
          <FormControl
            v-model="form.footer"
            type="text"
            :label="__('Footer Text')"
            :placeholder="__('e.g. Reply STOP to opt out')"
            :maxlength="LIMITS.footer"
            :disabled="!editable"
          />
        </Section>
      </template>

      <Section v-if="form.header_type !== 'PRODUCT' || isAuth" :title="__('Buttons')">
        <template v-if="editable && !isAuth && addableTypes.length" #action>
          <Dropdown :options="addableTypes.map((type) => ({ label: __(BUTTONS[type].label), onClick: () => buttons.push(makeButton(type)) }))" placement="right">
            <Button size="sm" variant="subtle" :label="__('Add button')">
              <template #prefix><LucidePlus class="size-4" /></template>
            </Button>
          </Dropdown>
        </template>
        <p v-if="!shownButtons.length" class="text-sm text-ink-gray-5">{{ __('No buttons yet.') }}</p>
        <WhatsAppButtonFields
          v-for="button in shownButtons"
          :key="button.key"
          :button="button"
          :types="isAuth ? ['OTP'] : typesFor(button)"
          :disabled="!editable"
          :removable="editable && !isAuth"
          :error="errors[`button_${button.key}`]"
          :screens="flows[button.flow]?.screens"
          :other-accounts="otherAccounts"
          @change-type="(type) => (button.button_type = type)"
          @change-flow="(flow) => setFlow(button, flow)"
          @remove="buttons = buttons.filter((b) => b !== button)"
        />
        <Field v-if="hasCoupon" :error="errors.offer_code" class="max-w-xs">
          <FormControl v-model="form.offer_code" type="text" :label="__('Offer Code')" :placeholder="__('e.g. SAVE20')" :maxlength="LIMITS.coupon" :disabled="!editable" />
        </Field>
      </Section>
      <p v-else class="text-sm text-ink-gray-6">{{ __('WhatsApp adds a View button to a product message.') }}</p>

      <Section :title="__('Meta Details')">
        <div class="fields">
          <FormControl
            v-model="form.dlt_template_id"
            type="text"
            :label="__('DLT Template ID')"
            :description="__('Optional. The telecom-registered ID, for regions that need one, such as India.')"
            :disabled="!editable"
          />
          <FormControl v-for="item in metaDetails" :key="item.label" :model-value="String(item.value)" type="text" :label="__(item.label)" disabled />
        </div>
        <p v-if="!onMeta" class="text-sm text-ink-gray-5">{{ __('Meta gives the template its ID once you send it for approval.') }}</p>
      </Section>

      <template #preview>
        <span class="text-sm text-ink-gray-6">{{ __('Preview') }}</span>
        <WhatsAppChatPreview :message="preview" />
      </template>
    </TemplateLayout>
  </div>
</template>

<script setup>
// One WhatsApp template on a site without msuite_frontend: the fields of its Desk form,
// under the same names and shown by the same rules, beside a live preview. "new" creates
// one. A template goes to Meta for review before broadcasts can use it. Carousels,
// catalogues and multi-product templates open read-only: Desk changes those.
import Link from '@/components/Controls/Link.vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import TemplateLayout from '@/components/TemplateLayout.vue'
import WhatsAppTemplateActions from '@/components/WhatsAppTemplateActions.vue'
import WhatsAppButtonFields from '@/components/WhatsAppButtonFields.vue'
import WhatsAppChatPreview from '@/components/WhatsAppChatPreview.vue'
import { globalStore } from '@/stores/global'
import { deskTemplateUrl } from '@/utils/deskTemplate.js'
import { useLeaveGuard } from '@/utils/leaveGuard.js'
import { templateStatus } from '@/utils/templateStatus.js'
import {
  SOURCES,
  isNumber,
  joinValues,
  loadFields,
  replaceVariables,
  splitValues,
  variableNames,
  withCurrent,
} from '@/utils/templateVariables.js'
import {
  BUTTONS,
  CATEGORIES,
  HEADER_TYPES,
  LIMITS,
  TEMPLATE_TYPES,
  buttonError,
  flowError,
  buttonRow,
  makeButton,
  readOffer,
  writeOffer,
} from '@/utils/whatsappTemplate.js'
import { Badge, Breadcrumbs, Dropdown, ErrorMessage, FileUploader, LoadingIndicator, call, toast } from 'frappe-ui'
import { computed, h, nextTick, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import LucideBold from '~icons/lucide/bold'
import LucideExternalLink from '~icons/lucide/external-link'
import LucideItalic from '~icons/lucide/italic'
import LucidePlus from '~icons/lucide/plus'
import LucideStrikethrough from '~icons/lucide/strikethrough'
import LucideUpload from '~icons/lucide/upload'
import LucideUserPlus from '~icons/lucide/user-plus'
import LucideX from '~icons/lucide/x'

const props = defineProps({ docname: { type: String, required: true } })

const DOCTYPE = 'WhatsApp Templates'
const API = 'msuite_whatsapp.api.v1.app.crud'
const EDITABLE_ON_META = ['APPROVED', 'REJECTED', 'PAUSED']
const STYLES = [
  { label: 'Bold', mark: '*', icon: LucideBold },
  { label: 'Italic', mark: '_', icon: LucideItalic },
  { label: 'Strikethrough', mark: '~', icon: LucideStrikethrough },
]
// what "Personalise" offers: details every CRM record has, each with an example for Meta's review
const DETAILS = [
  { label: 'First name', fields: ['first_name'], example: 'Priya' },
  { label: 'Last name', fields: ['last_name'], example: 'Sharma' },
  { label: 'Email', fields: ['email', 'email_id'], example: 'priya@example.com' },
  { label: 'Phone number', fields: ['mobile_no'], example: '+919876543210' },
  { label: 'Organization', fields: ['organization', 'company_name', 'organization_name'], example: 'Acme' },
]
// the choice "Fixed text" in a variable's list
const FIXED = '__fixed_text__'
// the choice "Decide when sending": nothing is saved, and a broadcast asks for the value
const LATER = '__later__'

// a titled part of the form, as the Desk form has them
const Section = (p, { slots }) =>
  h('section', { class: 'flex flex-col gap-3 border-t border-outline-gray-2 pt-5' }, [
    h('div', { class: 'flex min-h-7 items-center justify-between gap-2' }, [
      h('h2', { class: 'text-base font-medium text-ink-gray-9' }, p.title),
      slots.action?.(),
    ]),
    slots.default?.(),
  ])
Section.props = ['title']
// a field with its error under it
const Field = (p, { slots }) =>
  h('div', { class: 'min-w-0' }, [slots.default?.(), p.error ? h(ErrorMessage, { class: 'mt-1', message: p.error, 'data-error': '' }) : null])
Field.props = ['error']

const router = useRouter()
const { $dialog } = globalStore()
const isNew = computed(() => props.docname === 'new')
const record = ref(null)
const form = reactive({
  template_name: '',
  category: 'MARKETING',
  template_type: 'DEFAULT',
  whatsapp_account: '',
  language: '',
  header_type: '',
  header: '',
  sample: '',
  catalog_id: '',
  thumbnail_product_retailer_id: '',
  template: '',
  for_doctype: '',
  footer: '',
  add_security_recommendation: false,
  code_expiration_minutes: '',
  offer_code: '',
  dlt_template_id: '',
})
const examples = reactive({}) // variable -> example
const sources = reactive({}) // variable -> field of For DocType
const flows = reactive({}) // the flows of the Flow buttons, by name
const fixed = reactive({}) // variable -> text that is the same for everyone
const offer = reactive({ text: '', has_expiration: false })
const buttons = ref([])
const accounts = ref([])
const languages = ref([])
const fieldOptions = ref([])
const loading = ref(true)
const loadError = ref('')
const errors = reactive({})
const busy = ref('') // '', 'draft', 'submit' or 'refresh'
const perms = reactive({ write: isNew.value, delete: false })
const saved = ref('')
const scroller = ref(null)
const bodyArea = ref(null)
let caret = null

const tag = (name) => `{{${name}}}`
const isAuth = computed(() => form.category === 'AUTHENTICATION')
const onMeta = computed(() => Boolean(record.value?.id))
const status = computed(() => templateStatus(record.value?.status))
const variables = computed(() => (isAuth.value ? [] : variableNames(form.template)))
const fileTypes = computed(() => HEADER_TYPES.find((t) => t.value === form.header_type)?.accept)
const fileHref = computed(() => (/^(https?:\/\/|\/(?!\/))/i.test(form.sample) ? form.sample : undefined))
const fileName = computed(() => form.sample.split('/').pop())
const canHaveOffer = computed(() => form.category === 'MARKETING' && ['IMAGE', 'VIDEO'].includes(form.header_type))
const hasOffer = computed(() => canHaveOffer.value && Boolean(offer.text.trim()))
// an Authentication template has one OTP button and the others have none; both kinds are kept while the category changes
const shownButtons = computed(() => buttons.value.filter((b) => (b.button_type === 'OTP') === isAuth.value))
const hasCoupon = computed(() => !isAuth.value && shownButtons.value.some((b) => b.button_type === 'Copy Offer Code'))
const addableTypes = computed(() => (shownButtons.value.length < LIMITS.buttons ? typesFor(null) : []))

const needsDesk = computed(() => {
  const r = record.value
  return Boolean(r && (r.is_carousel || ['CATALOGUE', 'MPM'].includes(r.template_type) || (r.buttons || []).some((b) => !BUTTONS[b.button_type])))
})
// why this template cannot be changed here, or ''
const readOnlyReason = computed(() => {
  const r = record.value
  if (!r) return ''
  if (!perms.write) return __('You can view this template, but not change it.')
  if (needsDesk.value) return __('This template has a carousel or catalogue. Use "Open in Desk" to change it.')
  if (r.status === 'PENDING' || r.status === 'IN_APPEAL') return __('WhatsApp is reviewing this template. You can change it after the review.')
  if (r.status && r.status !== 'Draft' && !EDITABLE_ON_META.includes(r.status)) return __('WhatsApp does not allow changes to this template.')
  return ''
})
const editable = computed(() => (isNew.value ? perms.write : Boolean(record.value) && !readOnlyReason.value))
const dirty = computed(() => editable.value && JSON.stringify(snapshot()) !== saved.value)
useLeaveGuard(dirty)

const metaDetails = computed(() => {
  const r = record.value
  if (!r) return []
  const items = [
    { label: 'Template Name', value: r.actual_name || '—' },
    { label: 'ID', value: r.id || '—' },
    { label: 'Language Code', value: r.language_code || '—' },
  ]
  if (!r.id) return items
  return [
    ...items,
    { label: 'Total Sent', value: r.total_sent || 0 },
    { label: 'Total Delivered', value: r.total_delivered || 0 },
    { label: 'Total Read', value: r.total_read || 0 },
  ]
})
const breadcrumbs = computed(() => [
  { label: __('Templates'), route: { name: 'Templates', query: { kind: 'whatsapp' } } },
  {
    label: isNew.value ? __('New WhatsApp template') : record.value?.template_name || props.docname,
    route: { name: 'WhatsApp Template', params: { docname: props.docname } },
  },
])
const detailOptions = computed(() => [...DETAILS, { label: 'Fixed text', isFixed: true }, { label: 'Another field' }].map((detail) => ({ label: __(detail.label), onClick: () => addDetail(detail) })))

const preview = computed(() => {
  const account = accounts.value.find((a) => a.name === form.whatsapp_account)
  const message = {
    sender: { name: account?.account_name || account?.name || __('Your business') },
    buttons: shownButtons.value.map((b) => b.button_label || __(BUTTONS[b.button_type]?.example || b.button_type)),
    button_types: shownButtons.value.map((b) => (b.button_type === 'OTP' ? 'Copy Offer Code' : b.button_type)),
  }
  if (isAuth.value) {
    const minutes = form.code_expiration_minutes
    return {
      ...message,
      body: `${__('*123456* is your verification code.')}${form.add_security_recommendation ? ` ${__('For your security, do not share this code.')}` : ''}`,
      footer: minutes ? __('This code expires in {0} minutes.', [minutes]) : '',
    }
  }
  const isProduct = form.header_type === 'PRODUCT'
  return {
    ...message,
    header_type: form.header_type === 'TEXT' && !form.header.trim() ? '' : form.header_type,
    header: form.header_type === 'TEXT' ? form.header : '',
    media: fileTypes.value && form.sample ? { url: form.sample, name: fileName.value } : null,
    body: replaceVariables(form.template, (name) => fixed[name]?.trim() || exampleOf(name) || null) || __('Your message shows here.'),
    footer: hasOffer.value ? offer.text : form.footer,
    buttons: isProduct ? [__('View')] : message.buttons,
    button_types: isProduct ? [] : message.button_types,
  }
})

/** The button types a row may have: those not used up by the other rows. */
function typesFor(button) {
  return Object.keys(BUTTONS).filter((type) => {
    if (type === 'OTP') return false
    if (button?.button_type === type) return true
    const used = buttons.value.filter((b) => b !== button && b.button_type === type).length
    return used < (BUTTONS[type].most || LIMITS.buttons)
  })
}

function snapshot() {
  const names = variables.value
  return {
    ...form,
    examples: names.map((name) => examples[name] || ''),
    sources: names.map((name) => savedSources()[name] || ''),
    fixed: names.map((name) => fixed[name] ?? null),
    offer: { ...offer },
    buttons: shownButtons.value.map(buttonRow),
  }
}

function accountLabel(account) {
  const name = account.account_name || account.name
  return account.status && account.status !== 'Active' ? `${name} (${__(account.status)})` : name
}

function cleanName(value) {
  return (value || '').toLowerCase().replace(/[\s-]+/g, '_').replace(/[^a-z0-9_]/g, '').slice(0, LIMITS.name)
}

function checkFile(file) {
  const extension = file.name.split('.').pop().toLowerCase()
  return fileTypes.value.includes(extension) ? null : __('Choose a {0} file.', [fileTypes.value.join(', ')])
}

// ── Rules between fields, as on the Desk form ───────────────────────────────

watch(isAuth, (auth) => {
  if (auth && !shownButtons.value.length) buttons.value.push(makeButton('OTP', { button_label: 'Copy code' }))
})
watch(
  () => form.header_type,
  (type, before) => {
    if (loading.value) return
    if (type === 'PRODUCT') form.category = 'MARKETING'
    // a picture is no use as a document: another kind of header needs another file
    if (type !== before) form.sample = ''
  },
)

// ── What fills each variable: a field of For DocType, or the same text for everyone ──

const fieldsFailed = ref(false)
const doctypeHint = computed(() => {
  if (fieldsFailed.value) return __('Could not load its fields. Choose it again.')
  if (form.for_doctype && !SOURCES.some((o) => o.value === form.for_doctype)) {
    return __('Works for automations on this DocType. A broadcast can fill variables only from Lead, Deal, Contact or Organization.')
  }
  return __('The record the variables are filled from.')
})

async function loadFieldOptions() {
  const doctype = form.for_doctype
  fieldOptions.value = []
  fieldsFailed.value = false
  try {
    const found = await loadFields(doctype)
    if (doctype === form.for_doctype) fieldOptions.value = found
  } catch {
    if (doctype === form.for_doctype) fieldsFailed.value = true
  }
}

async function setDoctype(doctype) {
  if ((doctype || '') === form.for_doctype) return
  form.for_doctype = doctype || ''
  // the fields belonged to the other DocType
  for (const name of Object.keys(sources)) delete sources[name]
  await loadFieldOptions()
}

// a variable named after a field is filled from it, as when the template is sent
// A template that went to WhatsApp without a field was sent that way on purpose.
const sourceOf = (name) => sources[name] ?? (fieldOptions.value.some((f) => f.value === name) ? name : record.value?.id ? LATER : '')
const savedSources = () => Object.fromEntries(Object.entries(sources).filter(([, field]) => field !== LATER))

function choicesFor(name) {
  const first = { label: form.for_doctype ? __('Choose a field') : __('Choose how to fill it'), value: '' }
  const own = form.for_doctype ? withCurrent(fieldOptions.value, name in fixed || sourceOf(name) === LATER ? '' : sourceOf(name)) : []
  return [first, { label: __('Fixed text'), value: FIXED }, { label: __('Decide when sending'), value: LATER }, ...own]
}

function chooseSource(name, choice) {
  if (choice === FIXED) {
    delete sources[name]
    fixed[name] ??= ''
  } else {
    delete fixed[name]
    sources[name] = choice
  }
}

// ── The flow of a Flow button ───────────────────────────────────────────────

const wabaOf = (account) => accounts.value.find((a) => a.name === account)?.waba_id || ''

// The accounts of another business account: Meta refuses their flows here
const otherAccounts = computed(() => {
  const own = wabaOf(form.whatsapp_account)
  return own ? accounts.value.filter((a) => a.waba_id && a.waba_id !== own).map((a) => a.name) : []
})

async function loadFlow(name) {
  try {
    const flow = await call('frappe.client.get', { doctype: 'WhatsApp Flow', name })
    const screens = (flow.screens || []).map((s) => ({ label: s.screen_title ? `${s.screen_title} (${s.screen_id})` : s.screen_id, value: s.screen_id }))
    flows[name] = { status: flow.status || 'Draft', flow_id: flow.flow_id, whatsapp_account: flow.whatsapp_account, screens }
  } catch {
    flows[name] = null
  }
}

// Another flow has other screens: it opens at its first one, unless the user chooses
async function setFlow(button, name) {
  if (name === button.flow) return
  button.flow = name
  button.navigate_screen = ''
  if (!name) return
  await loadFlow(name)
  if (button.flow === name) button.navigate_screen ||= flows[name]?.screens[0]?.value || ''
}

// Meta needs an example of each variable. Fixed text is its own example, without commas: one would split it in two
const exampleOf = (name) => (name in fixed ? fixed[name].replace(/\s*,\s*/g, ' ') : examples[name] || '').trim()
const allExamples = () => Object.fromEntries(variables.value.map((name) => [name, exampleOf(name)]))

// ── Message ─────────────────────────────────────────────────────────────────

function rememberCaret(event) {
  caret = [event.target.selectionStart, event.target.selectionEnd]
}

async function replaceSelection(make) {
  const [start, end] = caret || [form.template.length, form.template.length]
  const { text, from, to } = make(form.template.slice(start, end), start)
  const next = form.template.slice(0, start) + text + form.template.slice(end)
  if (next.length > LIMITS.body) return
  form.template = next
  await nextTick()
  bodyArea.value?.focus()
  bodyArea.value?.setSelectionRange(from, to)
  caret = [from, to]
}

// A message with names, such as {{first_name}}, gets another name; any other message gets the next number
function nextVariable(field) {
  const names = variables.value
  if (names.every(isNumber)) return String(Math.max(0, ...names.map(Number)) + 1)
  const base = field || 'text'
  let name = base
  for (let n = 2; names.includes(name); n++) name = `${base}_${n}`
  return name
}

async function addDetail(detail) {
  // a broadcast is mostly sent to leads
  if (detail.fields && !form.for_doctype) await setDoctype('CRM Lead')
  const field = detail.fields?.find((name) => fieldOptions.value.some((f) => f.value === name))
  const name = nextVariable(field)
  const text = tag(name)
  if (form.template.length + text.length > LIMITS.body) return
  examples[name] = detail.example || ''
  delete fixed[name]
  delete sources[name]
  if (detail.isFixed) fixed[name] = ''
  else sources[name] = field || ''
  await replaceSelection((_, start) => ({ text, from: start + text.length, to: start + text.length }))
  // the menu takes the focus back when it closes
  const [from, to] = caret
  setTimeout(() => {
    bodyArea.value?.focus()
    bodyArea.value?.setSelectionRange(from, to)
  }, 300)
}

function wrap(mark) {
  const area = bodyArea.value
  caret = [area.selectionStart, area.selectionEnd]
  return replaceSelection((selected, start) => ({
    text: `${mark}${selected}${mark}`,
    from: start + 1,
    to: start + 1 + selected.length,
  }))
}

// Deleting a variable leaves a gap, and WhatsApp wants 1, 2, 3…: number them again
function renumber() {
  const old = variables.value
  if (!old.every(isNumber) || old.every((name, idx) => Number(name) === idx + 1)) return
  form.template = replaceVariables(form.template, (name) => tag(old.indexOf(name) + 1))
  for (const values of [examples, sources, fixed]) {
    const kept = old.map((name) => values[name])
    for (const name of Object.keys(values)) delete values[name]
    kept.forEach((value, idx) => value !== undefined && (values[idx + 1] = value))
  }
}

// ── Load ────────────────────────────────────────────────────────────────────

async function load() {
  loading.value = true
  try {
    const [accountList, languageList] = await Promise.all([
      call(`${API}.get_waba_accounts`).catch(() => []),
      call(`${API}.get_languages_list`).catch(() => []),
    ])
    accounts.value = accountList || []
    languages.value = languageList || []
    if (isNew.value) {
      const active = accounts.value.filter((a) => a.status === 'Active')
      form.whatsapp_account = active.length === 1 ? active[0].name : ''
      form.language = languages.value.find((l) => l.name === 'en')?.name || ''
    } else {
      const [r, permissions] = await Promise.all([
        call(`${API}.get_whatsapp_template`, { name: props.docname }),
        call('frappe.client.get_doc_permissions', { doctype: DOCTYPE, docname: props.docname }).catch(() => null),
      ])
      record.value = r
      perms.write = Boolean(permissions?.permissions?.write)
      perms.delete = Boolean(permissions?.permissions?.delete)
      fill(r)
    }
    await nextTick()
    saved.value = JSON.stringify(snapshot())
  } catch (err) {
    loadError.value = err.messages?.[0] || __('Could not load this template')
  } finally {
    loading.value = false
  }
}

function fill(r) {
  for (const key of Object.keys(form)) form[key] = typeof form[key] === 'boolean' ? Boolean(r[key]) : r[key] || ''
  form.sample = r.media_sample || r.sample || ''
  form.template_type ||= 'DEFAULT'
  Object.assign(offer, readOffer(r.button_configuration))
  buttons.value = [...(r.buttons || [])].sort((a, b) => (a.sequence || a.idx) - (b.sequence || b.idx)).map((b) => makeButton(b.button_type, b))
  for (const b of buttons.value) if (b.flow) loadFlow(b.flow)
  const names = variableNames(r.template)
  Object.assign(examples, splitValues(names, r.sample_values))
  for (const [name, field] of Object.entries(splitValues(names, r.field_names))) if (field) sources[name] = field
  Object.assign(fixed, readFixed(r.msuite_fixed_values, names))
  loadFieldOptions()
  if (r.whatsapp_account && !accounts.value.some((a) => a.name === r.whatsapp_account)) {
    accounts.value.push({ name: r.whatsapp_account, account_name: r.whatsapp_account })
  }
}
// the saved fixed texts of the variables that are still in the message
function readFixed(raw, names) {
  try {
    return Object.fromEntries(Object.entries(JSON.parse(raw || '{}') || {}).filter(([name]) => names.includes(name)))
  } catch {
    return {}
  }
}
load()

// ── Checks ──────────────────────────────────────────────────────────────────

function messageError(submitting) {
  const text = form.template.trim()
  if (!text) return __('Write the message.')
  if (form.header_type === 'PRODUCT' && text.length > LIMITS.productBody) return __('Shorten the message to {0} characters for a product.', [LIMITS.productBody])
  if (!submitting) return ''
  if (/^\{\{[^}]+\}\}|\{\{[^}]+\}\}$/.test(text)) return __('WhatsApp does not accept a message that starts or ends with a variable. Add a word before or after it.')
  const words = replaceVariables(text, () => ' ').match(/[\p{L}\p{N}_]+/gu) || []
  if (variables.value.length > 1 && words.length < variables.value.length * 2.5) return __('Add more words. WhatsApp does not accept this many variables in so short a message.')
  return ''
}

function validate(submitting) {
  const found = {}
  const add = (key, message) => message && (found[key] = message)
  if (!form.template_name) add('template_name', __('Give the template a label.'))
  if (!form.language) add('language', __('Choose a language.'))
  const account = accounts.value.find((a) => a.name === form.whatsapp_account)
  if (!account) add('whatsapp_account', __('Choose the account that sends it.'))
  else if (submitting && account.status === 'Inactive') add('whatsapp_account', __('This account is not connected. Reconnect it or choose another one.'))

  if (isAuth.value) {
    const minutes = form.code_expiration_minutes
    if (minutes && !(Number.isInteger(Number(minutes)) && minutes >= 1 && minutes <= 90)) add('code_expiration_minutes', __('Enter 1 to 90 minutes.'))
  } else {
    if (form.header_type === 'TEXT') {
      if (!form.header.trim()) add('header', __('Write the header, or set Header Type to None.'))
      else if (form.header.includes('{{')) add('header', __('The header cannot have variables here. Use plain text.'))
    }
    // Meta knows a flow template only by its button
    if (submitting && form.template_type === 'FLOW' && (form.header_type === 'PRODUCT' || !shownButtons.value.some((b) => b.button_type === 'Flow')))
      add('template_type', __('Add a Flow button below, or set Template Type to Default.'))
    if (submitting && fileTypes.value && !form.sample) add('sample', __('Upload a file.'))
    add('template', messageError(submitting))
    for (const name of variables.value) {
      const example = exampleOf(name)
      if (example.includes(',')) add(`example_${name}`, __('Leave out the comma.'))
      if (submitting && !(name in fixed) && !sourceOf(name)) add(`source_${name}`, __('Choose what fills this variable.'))
      if (submitting && !example) add(`example_${name}`, name in fixed ? __('Write the text.') : __('Add an example.'))
    }
  }
  if (form.header_type !== 'PRODUCT' || isAuth.value) {
    for (const b of shownButtons.value) {
      const problem = buttonError(b, shownButtons.value.filter((other) => other !== b))
      add(`button_${b.key}`, problem || (submitting && b.button_type === 'Flow' ? flowError(b, flows[b.flow], { template: wabaOf(form.whatsapp_account), flow: wabaOf(flows[b.flow]?.whatsapp_account) }) : ''))
    }
  }
  if (submitting && hasCoupon.value && !form.offer_code.trim()) add('offer_code', __('Add an example code.'))
  return found
}

// an error goes away as soon as its field is right
let submitted = false
watch(
  [form, examples, fixed, sources, buttons, flows],
  () => {
    const found = validate(submitted)
    for (const key of Object.keys(errors)) if (!found[key]) delete errors[key]
  },
  { deep: true },
)

async function showErrors(found) {
  Object.keys(errors).forEach((key) => delete errors[key])
  Object.assign(errors, found)
  await nextTick()
  scroller.value?.querySelector('[data-error]')?.scrollIntoView({ block: 'center' })
}

// ── Save ────────────────────────────────────────────────────────────────────

// Only what the chosen category and header use is sent, so a hidden field cannot block the save
function payload() {
  const auth = isAuth.value
  const isProduct = !auth && form.header_type === 'PRODUCT'
  const names = variables.value
  const rows = isProduct ? [] : shownButtons.value.map(buttonRow)
  const file = !auth && fileTypes.value ? form.sample : ''
  return {
    doctype: DOCTYPE,
    template_name: form.template_name,
    whatsapp_account: form.whatsapp_account,
    category: form.category,
    template_type: auth ? 'OTP' : form.template_type === 'OTP' ? 'DEFAULT' : form.template_type,
    language: form.language,
    header_type: auth ? '' : form.header_type,
    header: !auth && form.header_type === 'TEXT' ? form.header.trim() : '',
    sample: file,
    media_sample: file,
    catalog_id: isProduct ? form.catalog_id.trim() : '',
    thumbnail_product_retailer_id: isProduct ? form.thumbnail_product_retailer_id.trim() : '',
    template: auth ? '' : form.template,
    parameter_format: names.every(isNumber) ? 'POSITIONAL' : 'NAMED',
    for_doctype: names.length ? form.for_doctype : '',
    sample_values: joinValues(names, allExamples()),
    field_names: names.length && form.for_doctype ? joinValues(names, savedSources()) : '',
    msuite_fixed_values: writeFixed(names),
    footer: auth || hasOffer.value ? '' : form.footer.trim(),
    add_security_recommendation: auth && form.add_security_recommendation ? 1 : 0,
    code_expiration_minutes: auth ? Number(form.code_expiration_minutes) || 0 : 0,
    button_configuration: writeOffer(record.value?.button_configuration, hasOffer.value ? offer : null),
    offer_code: hasCoupon.value ? form.offer_code.trim() : '',
    dlt_template_id: form.dlt_template_id.trim(),
    buttons: rows,
    // the older single-button fields; button_type has no "Request Contact Info"
    button_type: rows.findLast((b) => b.button_type !== 'Request Contact Info')?.button_type || '',
    quick_replies: JSON.stringify(rows.filter((b) => b.button_type === 'Quick Reply').map((b) => b.button_label)),
  }
}

function writeFixed(names) {
  const texts = names.filter((name) => fixed[name]?.trim()).map((name) => [name, fixed[name].trim()])
  return texts.length ? JSON.stringify(Object.fromEntries(texts)) : ''
}

async function submit() {
  renumber()
  submitted = true
  busy.value = 'submit'
  // read again: a flow can be published in another tab after it was selected
  await Promise.all(shownButtons.value.filter((b) => b.button_type === 'Flow' && b.flow).map((b) => loadFlow(b.flow)))
  busy.value = ''
  const found = validate(true)
  await showErrors(found)
  if (Object.keys(found).length) return
  const message = !onMeta.value
    ? __('WhatsApp reviews the template. After this you cannot change its label, language or account.')
    : record.value.status === 'APPROVED'
      ? __('WhatsApp allows one edit in 24 hours and 10 in 30 days. The template goes back to review.')
      : __('WhatsApp reviews the template again.')
  confirm({ title: onMeta.value ? __('Update on Meta?') : __('Send for approval?'), message, action: __('Send'), run: () => save(true) })
}

async function save(submitting) {
  renumber()
  submitted = submitting
  const found = validate(submitting)
  await showErrors(found)
  if (Object.keys(found).length) return
  busy.value = submitting ? 'submit' : 'draft'
  try {
    if (isNew.value && (await call(`${API}.check_template_duplicate`, { template_name: form.template_name, language: form.language }))) {
      showErrors({ template_name: __('You already have a template with this label in this language. Choose another one.') })
      return
    }
    // a new template with status PENDING is sent to Meta when it is saved
    const doc = { ...payload(), ...(isNew.value ? { status: submitting ? 'PENDING' : 'Draft' } : { name: props.docname }) }
    const sent = JSON.stringify(snapshot())
    const result = await call(`${API}.save_whatsapp_template`, { doc: JSON.stringify(doc) })
    saved.value = sent
    if (submitting && !isNew.value) await call('run_doc_method', { dt: DOCTYPE, dn: props.docname, method: 'push_to_meta' })
    toast.success(submitting ? __('Sent for approval') : __('Template saved'))
    if (isNew.value) router.replace({ name: 'WhatsApp Template', params: { docname: result.name } })
    else await reloadRecord()
  } catch (err) {
    showErrors({ save: err.messages?.[0] || __('Could not save the template') })
  } finally {
    busy.value = ''
  }
}

// the status and Meta's details after a save; what is being typed stays
async function reloadRecord() {
  record.value = await call(`${API}.get_whatsapp_template`, { name: props.docname })
}

function openDesk() {
  window.open(deskTemplateUrl(props.docname), '_blank', 'noopener')
}

function confirm({ title, message, action, theme, run }) {
  $dialog({
    title,
    message,
    size: 'sm',
    actions: [
      { label: __('Cancel'), onClick: ({ close }) => close() },
      { label: action, variant: 'solid', ...(theme ? { theme } : {}), onClick: ({ close }) => (close(), run()) },
    ],
  })
}

/** Runs one server call with its button busy, and shows what went wrong. */
async function run(name, work) {
  busy.value = name
  try {
    await work()
  } catch (err) {
    showErrors({ save: err.messages?.[0] || __('That did not work. Try again.') })
  } finally {
    busy.value = ''
  }
}

function confirmRefresh() {
  confirm({
    title: __('Refresh from Meta?'),
    message: __('This replaces the template with the version on Meta. Changes you have not sent are lost.'),
    action: __('Refresh'),
    run: () =>
      run('refresh', async () => {
        await call('run_doc_method', { dt: DOCTYPE, dn: props.docname, method: 'refresh_from_meta' })
        await load()
      }),
  })
}

function leaveDeleted() {
  saved.value = JSON.stringify(snapshot())
  router.push({ name: 'Templates', query: { kind: 'whatsapp' } })
}
</script>

<style scoped>
.fields {
  display: grid;
  gap: 1rem 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
}
</style>
