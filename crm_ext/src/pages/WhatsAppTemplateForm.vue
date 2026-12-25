<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="breadcrumbs" />
    </template>
    <template v-if="canDelete" #right-header>
      <Button theme="red" :label="__('Delete')" :loading="deleting" @click="confirmDelete" />
    </template>
  </LayoutHeader>

  <div class="relative min-h-0 flex-1">
    <div v-if="!ready" class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
      <template v-if="!hasEditor">
        <span class="text-base font-medium text-ink-gray-8">{{ __('WhatsApp templates open in Desk on this site') }}</span>
        <Button variant="solid" :label="__('Open in Desk')" :href="deskTemplateUrl(docname)" />
      </template>
      <template v-else-if="failed">
        <span class="text-base font-medium text-ink-gray-8">{{ __('The template editor could not open') }}</span>
        <span class="text-sm text-ink-gray-6">{{ __('Try again, or open the template in Desk. You need access to WhatsApp templates.') }}</span>
        <div class="flex gap-2">
          <Button :label="__('Try again')" @click="retry" />
          <Button :label="__('Open in Desk')" :href="deskTemplateUrl(docname)" />
        </div>
      </template>
      <LoadingIndicator v-else class="size-5 text-ink-gray-5" />
    </div>
    <iframe
      v-if="hasEditor && !failed"
      :key="attempt"
      ref="frame"
      :src="src"
      :title="__('WhatsApp template editor')"
      class="absolute inset-0 size-full border-0"
      :class="!ready && 'invisible'"
      @load="onLoad"
    />
  </div>
</template>

<script setup>
// A WhatsApp template in MSuite's own template editor, so CRM and MSuite share one.
// The editor is a page of the same site, shown in a frame without MSuite's sidebar
// and top bar. It leaves for MSuite's template list when the template is saved or
// cancelled: that opens CRM's list instead. Any other MSuite page opens in a new tab.
// A site without msuite_frontend has no such editor: the page points to the Desk form.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { campaignsAccess } from '@/stores/access.js'
import { globalStore } from '@/stores/global'
import { deskTemplateUrl } from '@/utils/deskTemplate.js'
import { addVariableFields } from '@/utils/editorVariables.js'
import { useLeaveGuard } from '@/utils/leaveGuard.js'
import { joinValues, splitValues, variableNames } from '@/utils/templateVariables.js'
import { Breadcrumbs, LoadingIndicator, call, toast } from 'frappe-ui'
import { computed, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({ docname: { type: String, required: true } })

const DOCTYPE = 'WhatsApp Templates'
const API = 'msuite_whatsapp.api.v1.app.crud'
// route names of msuite_frontend
const EDITOR_ROUTE = 'WhatsAppTemplateEditor'
const LIST_ROUTE = 'WhatsAppTemplates'
// where msuite_frontend keeps the person's theme choice
const THEME_KEY = 'msuite_theme_mode'
const OPEN_TIMEOUT = 30000
// everything around the editor: sidebar, top bar, page title, welcome tour and the assistant's figure
const FRAME_STYLE = `
  .app-shell > :not(.main), .main > .topbar, .editor-page > .page-header, .tour, .aivo-launcher, flow-launcher, .ca-agent-root { display: none !important; }
  /* Meta's link tracking notice; the setting keeps its value, on for a new template */
  .editor-page div:has(> #use-link-tracking) { display: none !important; }
  .app-shell { display: block !important; }
  .main { margin: 0 !important; width: 100% !important; height: 100% !important; }
  .content { padding: 20px !important; }
  /* the field CRM adds beside each variable's sample */
  [data-msuite-crm-field="source"] { width: 45% !important; margin-left: 8px; flex-shrink: 0; }
  [data-msuite-crm-field="source"]:has(+ [data-msuite-crm-field="text"]) { width: 18% !important; }
  [data-msuite-crm-field="text"] { width: calc(27% - 8px) !important; margin-left: 8px; flex-shrink: 0; }
  .msuite-combobox-list { position: absolute; z-index: 30; top: calc(100% + 4px); left: 0; right: 0; max-height: 280px; overflow-y: auto; padding: 4px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg-surface); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25); font-size: 14px; color: var(--text-primary); }
  .msuite-combobox-list[hidden] { display: none; }
  .msuite-combobox-list [role="option"] { padding: 7px 10px; border-radius: 6px; cursor: pointer; }
  .msuite-combobox-list [role="option"].is-active, .msuite-combobox-list [role="option"]:hover { background: var(--bg-sunken); }
  .msuite-combobox-list [aria-selected="true"] { font-weight: 600; }
  .msuite-combobox-group { padding: 8px 10px 4px; font-size: 12px; color: var(--text-tertiary); }
  html, body, .app-shell, .main, .content { background: var(--bg-page) !important; }
  .form-panel, .preview-panel { box-shadow: none !important; }
  /* WhatsApp's own dark colours for the message preview */
  [data-theme="dark"] .phone-frame { border-color: var(--border) !important; }
  [data-theme="dark"] .wa-chat-bg { background: #0b141a !important; }
  [data-theme="dark"] .wa-message-card, [data-theme="dark"] .wa-carousel-card { background: #202c33 !important; border-color: #2f3b43 !important; }
  [data-theme="dark"] .wa-message-card::before { border-right-color: #202c33 !important; }
  [data-theme="dark"] :is(.wa-msg-header, .wa-msg-body, .wa-msg-offer-text, .wa-msg-catalog-title, .wa-carousel-title) { color: #e9edef !important; }
  [data-theme="dark"] :is(.wa-msg-footer, .wa-msg-time, .wa-msg-offer-ends, .wa-msg-catalog-sub, .wa-carousel-price) { color: #8696a0 !important; }
  [data-theme="dark"] :is(.wa-card-button-row, .wa-btn-text, .wa-btn-icon, .wa-carousel-btn) { color: #53bdeb !important; }
  [data-theme="dark"] :is(.wa-msg-media, .wa-msg-doc) { background: #111b21 !important; }
`
// CRM's colour for each of MSuite's, so the editor looks like the CRM pages around it
const CRM_COLOURS = {
  'surface-base': ['bg-page', 'bg-surface', 'surface-page', 'surface-bg', 'surface-surface', 'text-on-brand'],
  'surface-gray-1': ['ink-25', 'brand-25', 'brand-50', 'brand-lighter'],
  'surface-gray-2': ['bg-sunken', 'bg-hover', 'surface-sunken', 'surface-gray-1', 'surface-surface-dark', 'ink-50', 'gray-50', 'brand-100', 'brand-light'],
  'outline-gray-1': ['border-soft'],
  'outline-gray-2': ['border', 'border-base', 'border-color', 'border-medium', 'ink-100', 'ink-200', 'gray-200', 'brand-200'],
  'outline-gray-3': ['border-strong', 'border-dark', 'brand-300'],
  'ink-gray-5': ['text-tertiary', 'text-muted', 'ink-300', 'ink-400', 'ink-500', 'slate-500'],
  'ink-gray-6': ['text-secondary', 'ink-600', 'gray-600', 'brand-400', 'brand-500'],
  'ink-gray-8': ['ink-700', 'ink-800', 'ink-850', 'brand-600', 'brand-700', 'brand-dark'],
  'ink-gray-9': ['text-primary', 'ink-900', 'brand', 'brand-800', 'primary', 'accent', 'brand-color'],
}

const router = useRouter()
const { $dialog } = globalStore()
const hasEditor = campaignsAccess.hasMsuiteFrontend
const isNew = computed(() => props.docname === 'new')
const src = computed(() => `/msuite/whatsapp/templates/new${isNew.value ? '' : `?name=${encodeURIComponent(props.docname)}`}`)
const label = ref(isNew.value ? __('New WhatsApp template') : props.docname)
const breadcrumbs = computed(() => [
  { label: __('Templates'), route: { name: 'Templates', query: { kind: 'whatsapp' } } },
  { label: label.value, route: { name: 'WhatsApp Template', params: { docname: props.docname } } },
])

const frame = ref(null)
const attempt = ref(0)
const ready = ref(false)
const failed = ref(false)
const dirty = ref(false)
const canDelete = ref(false)
const deleting = ref(false)
useLeaveGuard(dirty)

// ── The frame ───────────────────────────────────────────────────────────────

let timer = null
let themeObserver = null

function onLoad() {
  const page = frame.value?.contentDocument
  // signed out, or no access to MSuite: the server sends the frame somewhere else
  if (!page || !frame.value.contentWindow.location.pathname.startsWith('/msuite/')) return fail()
  const style = page.createElement('style')
  style.textContent = FRAME_STYLE
  page.head.append(style)
  for (const event of ['input', 'change']) page.addEventListener(event, () => (dirty.value = ready.value), true)
  waitForEditor(page, Date.now())
}

// The editor is there once MSuite has started and drawn it
function waitForEditor(page, started) {
  clearTimeout(timer)
  const host = page.getElementById('app')?.__vue_app__?.config.globalProperties.$router
  if (host && page.querySelector('.editor-page')) {
    host.beforeEach((to) => leave(host, to))
    followTheme(page)
    variableFields = addVariableFields(page, () => (dirty.value = true))
    if (savedVariables) variableFields.set(...savedVariables)
    addVariablesToSave(page.defaultView)
    ready.value = true
  } else if (Date.now() - started > OPEN_TIMEOUT) fail()
  else timer = setTimeout(() => waitForEditor(page, started), 100)
}

function leave(host, to) {
  if (to.name === EDITOR_ROUTE) return true
  if (to.name === LIST_ROUTE) {
    dirty.value = false
    router.push({ name: 'Templates', query: { kind: 'whatsapp' } })
  } else window.open(host.resolve(to.fullPath).href, '_blank', 'noopener')
  return false
}

// CRM's light or dark theme, also when it changes while the editor is open. MSuite
// computes its colours, so its own (hidden) theme switch is used. The switch saves
// the choice for all of MSuite: the person's own choice is put back.
function followTheme(page) {
  const root = document.documentElement
  const colours = page.createElement('style')
  page.head.append(colours)
  const apply = () => {
    const theme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    const crm = getComputedStyle(root)
    const rules = Object.entries(CRM_COLOURS).flatMap(([name, own]) => own.map((key) => `--${key}: ${crm.getPropertyValue(`--${name}`)} !important;`))
    // MSuite writes its colours on the element itself, which only !important beats
    colours.textContent = `html { color-scheme: ${theme}; ${rules.join(' ')} }`
    if (page.documentElement.getAttribute('data-theme') === theme) return
    const own = localStorage.getItem(THEME_KEY)
    page.querySelector(`.topbar [role="radio"][title="${theme === 'dark' ? 'Dark' : 'Light'}"]`)?.click()
    if (own === null) localStorage.removeItem(THEME_KEY)
    else localStorage.setItem(THEME_KEY, own)
  }
  apply()
  themeObserver?.disconnect()
  themeObserver = new MutationObserver(apply)
  themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
}

// ── The DocType and fields of the variables, which the editor does not have ──

let variableFields = null
// what the template was saved with: [DocType, variable -> field, variable -> fixed text]
let savedVariables = isNew.value ? ['', {}, {}] : null

// The editor saves the template itself: its request takes the DocType and fields along
function addVariablesToSave(host) {
  const send = host.fetch
  host.fetch = (url, options) => {
    // when the saved choice could not be read, the save leaves it alone
    if (savedVariables && String(url).includes('.save_whatsapp_template')) {
      const body = JSON.parse(options.body)
      const doc = JSON.parse(body.doc)
      const { doctype, sources, fixed } = variableFields.value
      const names = doc.category === 'AUTHENTICATION' ? [] : variableNames(doc.template)
      doc.for_doctype = names.length ? doctype : ''
      doc.field_names = doctype ? joinValues(names, sources) : ''
      const texts = names.filter((name) => fixed[name]?.trim()).map((name) => [name, fixed[name].trim()])
      doc.msuite_fixed_values = texts.length ? JSON.stringify(Object.fromEntries(texts)) : ''
      options = { ...options, body: JSON.stringify({ ...body, doc: JSON.stringify(doc) }) }
    }
    return send.call(host, url, options)
  }
}

function fail() {
  clearTimeout(timer)
  failed.value = true
}

function retry() {
  failed.value = false
  attempt.value++
}

onUnmounted(() => {
  clearTimeout(timer)
  themeObserver?.disconnect()
  variableFields?.stop()
})

// ── What CRM needs of a saved template: its variables, and whether it can be deleted ──

// only the variables that have a field, so the others can still take one of their own name
function chosenFields(record) {
  const sources = splitValues(variableNames(record.template), record.field_names)
  return Object.fromEntries(Object.entries(sources).filter(([, field]) => field))
}

function fixedTexts(record) {
  try {
    return JSON.parse(record.msuite_fixed_values || '{}') || {}
  } catch {
    return {}
  }
}

async function loadRecord() {
  if (isNew.value) return
  try {
    const [record, permissions] = await Promise.all([
      call(`${API}.get_whatsapp_template`, { name: props.docname }),
      call('frappe.client.get_doc_permissions', { doctype: DOCTYPE, docname: props.docname }),
    ])
    label.value = record.template_name
    savedVariables = [record.for_doctype || '', chosenFields(record), fixedTexts(record)]
    variableFields?.set(...savedVariables)
    // only a draft that never went to Meta
    canDelete.value = record.status === 'Draft' && !record.id && Boolean(permissions?.permissions?.delete)
  } catch {
    // the editor itself says what is wrong with the template
  }
}
loadRecord()

function confirmDelete() {
  $dialog({
    title: __('Delete {0}?', [label.value]),
    message: __('The draft is deleted. It was never sent to Meta. This cannot be undone.'),
    size: 'sm',
    actions: [
      { label: __('Cancel'), onClick: ({ close }) => close() },
      { label: __('Delete'), variant: 'solid', theme: 'red', onClick: ({ close }) => (close(), remove()) },
    ],
  })
}

async function remove() {
  deleting.value = true
  try {
    await call(`${API}.delete_whatsapp_template`, { name: props.docname, delete_from_whatsapp: 0 })
    dirty.value = false
    toast.success(__('Template deleted'))
    router.push({ name: 'Templates', query: { kind: 'whatsapp' } })
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not delete the template'))
  } finally {
    deleting.value = false
  }
}
</script>
