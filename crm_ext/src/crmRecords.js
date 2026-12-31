// From CRM 16.11, a broadcast, recipient list or unsubscribe opens in CRM's own record page: its
// Details, Activity and Attachments tabs and side panel. Our record script of the DocType
// (setup/crm_list_scripts.py) calls `msuiteCrmRecord` here, which adds what CRM's page does not
// have: header buttons (add contacts, preview, launch, delete), the report of a launched
// broadcast as a tab, and the choices of fields that depend on other fields.
//
// Older CRMs, and sites where an admin turned the script off, show our own record pages.
import BroadcastForm from '@/components/BroadcastForm.vue'
import BroadcastReport from '@/components/BroadcastReport.vue'
import PeopleDialog from '@/components/PeopleDialog.vue'
import RecipientListForm from '@/components/RecipientListForm.vue'
import UnsubscribeLinks from '@/components/UnsubscribeLinks.vue'
import { call } from 'frappe-ui'
import { SECTIONS, crmPath } from './pages.js'
import { crmComponent, openPart } from './parts.js'
import { confirmDeleteRecord } from './utils/deleteRecord.js'
import { globalStore } from './stores/global.js'

const BROADCAST_API = 'msuite_campaigns.broadcast.api.v1.broadcast'
const LIST_API = 'msuite_campaigns.audience.api.v1.recipient_list'
const UNSUBSCRIBE_API = 'msuite_campaigns.broadcast.api.v1.unsubscribes'

const CHANNELS = ['WhatsApp', 'Email', 'SMS']
const TEMPLATE_FIELD = { WhatsApp: 'whatsapp_template', Email: 'email_template', SMS: 'sms_template' }
// what sending fills in on a channel's row, and a switch that is not for people
const RESULT_FIELDS = [
  'recipient_count', 'sent_count', 'delivered_count', 'read_count', 'failed_count', 'bounced_count', 'opened_count',
  'clicked_count', 'unsubscribed_count', 'retry_count', 'actual_credits', 'use_batched_enqueue',
]
const PREVIEWS = ['WhatsApp', 'Email']
// CRM's own record types: the ones template variables are filled from
const VARIABLE_SOURCES = ['CRM Lead', 'CRM Deal', 'Contact', 'CRM Organization']
const PERSON_COLUMNS = [
  { label: 'Name', value: 'recipient_name' },
  { label: 'First name', value: 'first_name' },
]
const FROM_FIELD = 'Field'
const FROM_LIST = 'List column'
const FIXED_TEXT = 'Fixed text'
const EMAIL_STATUSES = {
  Pending: 'Pending', ok: 'Valid', catch_all: 'Catch-all', unknown: 'Unknown', disposable: 'Disposable', invalid: 'Invalid', error: 'Not checked',
}

const recordAddress = (section, name) => `${crmPath(section)}/${encodeURIComponent(name)}`
const messageOf = (err, fallback) => err.messages?.[0] || fallback

// --- Create, from CRM's list or the "+" of a linked record ---

// CRM's record page shows only a saved record, so Create saves a new one with these values and opens
// it. It is removed again when it is left without a change.
const NEW_VALUES = {
  'Recipient List': async () => {
    const base = __('New recipient list')
    const rows = await call('frappe.client.get_list', {
      doctype: 'Recipient List',
      filters: { name: ['like', `${base}%`] },
      fields: ['name'],
      limit_page_length: 0,
    })
    const taken = rows.map((row) => row.name)
    let name = base
    for (let n = 2; taken.includes(name); n++) name = `${base} ${n}`
    return { list_name: name, source: 'Manual' }
  },
  Broadcast: async () => {
    const res = await call(`${BROADCAST_API}.get_available_channels`).catch(() => null)
    const channel = CHANNELS.find((name) => res?.channels?.includes(name.toLowerCase()))
    return {
      title: __('New broadcast'),
      status: 'Draft',
      recipient_source: 'Recipient List',
      channels: channel ? [{ doctype: 'Broadcast Channel', channel, status: 'Draft' }] : [],
    }
  },
}

let creating = false
// the record made last by Create: { doctype, name, modified, path }
let untouched = null

// Two people who press Create in the same moment ask for the same name: the later one tries again
async function insertNew(doctype, values, tries = 4) {
  try {
    return await call('frappe.client.insert', { doc: { ...(await NEW_VALUES[doctype]()), ...values, doctype } })
  } catch (err) {
    if (tries <= 1 || !['QueryDeadlockError', 'DuplicateEntryError'].includes(err.exc_type)) throw err
    await new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 500))
    return insertNew(doctype, values, tries - 1)
  }
}

/** Makes a new record and opens it in CRM's record page. */
export async function createRecord(controller, section, values = {}) {
  if (creating) return
  creating = true
  const { doctype } = section
  try {
    const { name, modified } = await insertNew(doctype, values)
    await controller.router.push(recordAddress(section, name))
    untouched = { doctype, name, modified, path: controller.router.currentRoute.value.path }
  } catch (err) {
    controller.toast.error(messageOf(err, __('Could not create it')))
  } finally {
    creating = false
  }
}

/** Removes the record Create made, once its page is left and nothing was done with it. */
export function discardUntouched(path) {
  if (!untouched || path === untouched.path) return
  const { doctype, name, modified } = untouched
  const page = openPages.get(doctype)
  untouched = null
  // typed but not saved: CRM keeps it for when the record is opened again
  if (page?.doc?.name === name && page.isDirty) return
  call('msuite_campaigns.crm_ext.discard_untouched', { doctype, name, modified }).catch(() => {})
}

// --- the record page ---

/** What the script of one open record works with. CRM keeps `page` for as long as it knows the record. */
function openRecord(controller, doctype) {
  const page = controller._originalDocumentContext
  const section = SECTIONS.find((one) => one.doctype === doctype)
  return {
    controller,
    page,
    section,
    get doc() {
      return page.doc
    },
    // an action works on the saved record, so it takes unsaved edits along
    async save() {
      if (page.isDirty) await page.save.submit()
      return !page.isDirty
    },
    async reload() {
      await page.reload()
      refresh(controller, doctype)
    },
    set: (field, properties) => controller.setFieldProperties(field, properties),
  }
}

const RECORDS = { Broadcast: broadcastPage, 'Recipient List': recipientListPage, 'Email Unsubscribe': unsubscribePage }

// the page of the record opened last, by DocType
const openPages = new Map()

function refresh(controller, doctype) {
  openPages.set(doctype, controller._originalDocumentContext)
  const record = openRecord(controller, doctype)
  if (record.doc) return RECORDS[doctype](record)
}

/**
 * Called by the record script of a DocType: without `event` when the record shows or was saved, else
 * with the field that changed. `row` is the changed row of a table.
 */
window.msuiteCrmRecord = function onRecord(controller, doctype, event = '', row = null) {
  if (!event) return refresh(controller, doctype)
  return FIELD_EVENTS[doctype]?.[event]?.(openRecord(controller, doctype), row)
}

// On a phone CRM shows the actions in a sheet, which blocks the page until it has closed. A dialog
// opened before that would leave the page blocked for good.
async function sheetClosed() {
  for (let waited = 0; waited < 1500 && document.body.style.pointerEvents === 'none'; waited += 50) {
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
}

const afterSheet = (item) => {
  if (item.items) return { ...item, items: item.items.map(afterSheet) }
  return { ...item, onClick: () => sheetClosed().then(item.onClick) }
}

function setHeader(controller, items) {
  controller.header = items.map(afterSheet)
}

// Groups without a label of their own go into the page's "⋯" menu
const inMenu = (items) => ({ group: 'MSuite', hideLabel: true, items })

function deleteItem({ section, doc, controller }, label) {
  return {
    label: __('Delete'),
    icon: 'lucide-trash-2',
    onClick: () =>
      confirmDeleteRecord({
        name: doc.name,
        label,
        method: section.deleteMethod,
        note: section.deleteOneNote,
        unlinkNote: section.unlinkOneNote,
        onDeleted: () => controller.router.push(crmPath(section)),
      }),
  }
}

// --- recipient list ---

function recipientListPage(record) {
  const { controller, doc } = record
  setHeader(controller, [
    { label: __('Add contacts'), icon: 'lucide-user-plus', onClick: () => addContacts(record) },
    { label: __('Validate contacts'), icon: 'lucide-badge-check', disabled: !doc.contacts?.length, onClick: () => validateContacts(record) },
    inMenu([deleteItem(record, doc.list_name || doc.name)]),
  ])
  // how contacts were imported: chosen in "Add contacts", not here
  record.set('source', { read_only: true })
  for (const field of ['doctype_to_import', 'phone_field', 'email_field', 'name_field', 'data_fields', 'import_filters_editor', 'message_activity_editor'])
    record.set(field, { hidden: true })
  record.set('contacts.email_status', {
    options: Object.entries(EMAIL_STATUSES).map(([value, label]) => ({ label: __(label), value })),
  })
}

// A list is named by its List Name, which a plain save puts back: a new one renames the list. The
// broadcasts that use it follow.
async function renameList(record) {
  const { doc, controller, section, page } = record
  const { toast, router } = controller
  const name = (doc.list_name || '').trim()
  doc.list_name = doc.name
  if (!name || name === doc.name || !(await record.save())) return
  try {
    const renamed = await call('frappe.client.rename_doc', { doctype: section.doctype, old_name: doc.name, new_name: name })
    if (untouched?.name === page.doc.name) untouched = null
    await router.replace(recordAddress(section, renamed))
  } catch (err) {
    toast.error(messageOf(err, __('Could not rename the list')))
  }
}

async function addContacts(record) {
  if (!(await record.save())) return
  openPart(RecipientListForm, { docname: record.doc.name, addOnly: true, onChanged: record.reload })
}

async function validateContacts(record) {
  const { toast } = record.controller
  if (!(await record.save())) return
  toast.info(__('Checking the contacts…'))
  try {
    const result = await call(`${LIST_API}.validate_recipient_list`, { recipient_list: record.doc.name, force: 1 })
    if (result.queued) {
      toast.info(__('Checking {0} contacts in the background.', [result.total]))
      return
    }
    await record.reload()
    const email = result.summary?.email || {}
    const checked = Object.values(email).reduce((sum, n) => sum + n, 0)
    if (checked && email.error === checked) toast.warning(__('The email check service is not available. Emails were not checked.'))
    else toast.success(__('Contacts checked'))
  } catch (err) {
    toast.error(messageOf(err, __('Could not check the contacts')))
  }
}

// --- unsubscribe ---

async function unsubscribePage(record) {
  const { controller, doc } = record
  const remove = inMenu([deleteItem(record, doc.email)])
  setHeader(controller, [remove])
  // Frappe refuses to untick it; Re-subscribe is the way back
  record.set('global_unsubscribe', { read_only: Boolean(doc.global_unsubscribe) })
  controller.panelSections = [
    {
      name: 'msuite_links',
      label: __('Leads and deals'),
      opened: true,
      component: crmComponent(controller.h, UnsubscribeLinks, () => ({ docname: doc.name })),
    },
  ]
  if (!doc.global_unsubscribe) return
  const { can_resubscribe } = await call(`${UNSUBSCRIBE_API}.get_unsubscribe`, { name: doc.name }).catch(() => ({}))
  if (can_resubscribe) setHeader(controller, [{ label: __('Re-subscribe'), icon: 'lucide-mail-check', onClick: () => resubscribe(record) }, remove])
}

function resubscribe({ doc, controller, section }) {
  const { toast, router } = controller
  const { email, name } = doc
  globalStore().$dialog({
    title: __('Re-subscribe {0}?', [email]),
    message: __('Broadcast emails will reach this address again, and its leads and contacts are no longer marked unsubscribed.'),
    size: 'sm',
    actions: [
      { label: __('Cancel'), onClick: ({ close }) => close() },
      {
        label: __('Re-subscribe'),
        variant: 'solid',
        onClick: async ({ close }) => {
          close()
          try {
            await call(`${UNSUBSCRIBE_API}.resubscribe`, { name })
            toast.success(__('{0} is subscribed again', [email]))
            router.push(crmPath(section))
          } catch (err) {
            toast.error(messageOf(err, __('Could not re-subscribe')))
          }
        },
      },
    ],
  })
}

// --- broadcast ---

// Kept for as long as a record's page lives: its choices, and the variable rows added by itself
const broadcastStates = new WeakMap()
function stateOf({ page }) {
  if (!broadcastStates.has(page)) broadcastStates.set(page, { fields: [], columns: [], templates: {}, added: new Map() })
  return broadcastStates.get(page)
}

const isDraft = (doc) => doc.status === 'Draft'
const channelRows = (doc) => doc.channels || []
const parseRows = (text) => {
  try {
    return JSON.parse(text || '[]') || []
  } catch {
    return []
  }
}

function broadcastPage(record) {
  const { controller, page, doc } = record
  broadcastHeader(record)
  controller.tabs = [
    {
      name: 'Report',
      label: __('Report'),
      icon: 'lucide-chart-no-axes-column',
      condition: () => Boolean(page.doc) && !isDraft(page.doc),
      // a copy, as the report must not depend on CRM's own Vue
      component: crmComponent(controller.h, BroadcastReport, () => ({
        broadcast: JSON.parse(JSON.stringify(page.doc)),
        onReload: record.reload,
      })),
    },
  ]
  controller.tabOrder = isDraft(doc) ? [] : ['report']
  for (const field of ['campaign', 'legacy_doctype', 'legacy_name']) record.set(field, { hidden: true })
  record.set('products', { hidden: !channelRows(doc).some((row) => row.is_mpm) })
  // CRM hides an empty read-only field, so this one shows only when there is something to tell
  record.set('launch_error', { read_only: true })
  // before a launch they are all 0 and stand above the account and template in a row's dialog
  for (const field of RESULT_FIELDS) record.set(`channels.${field}`, { hidden: isDraft(doc) })
  lockLaunched(record)
  if (!isDraft(doc)) return undefined
  record.set('channels', { description: __('To pick the account it sends from and the template, open the row: ⋯, then Edit.') })
  record.set('reference_doctype', { link_filters: { name: ['in', VARIABLE_SOURCES] } })
  return Promise.all([setChannelChoices(record), loadVariableChoices(record)])
}

// Once launched, a broadcast is not changed any more, as on our own page
function lockLaunched({ controller, page, set }) {
  const locked = !isDraft(page.doc)
  for (const field of ['title', 'reference_doctype', 'recipient_source', 'recipient_list', 'schedule_mode', 'scheduled_time', 'description', 'channels', 'template_variable_map', 'products']) {
    if (locked) set(field, { read_only: true })
    else controller.removeFieldProperty(field, 'read_only')
  }
}

function broadcastHeader(record) {
  const { controller, doc } = record
  const menu = inMenu([deleteItem(record, doc.title || doc.name)])
  if (!isDraft(doc)) {
    setHeader(controller, [menu])
    return
  }
  const people = parseRows(doc.individual_recipients)
  const previews = PREVIEWS.filter((channel) => channelRows(doc).some((row) => row.channel === channel && row[TEMPLATE_FIELD[channel]]))
  setHeader(controller, [
    ...(doc.recipient_source === 'Individual'
      ? [{ label: people.length ? __('People ({0})', [people.length]) : __('Add people'), icon: 'lucide-user-plus', onClick: () => editPeople(record) }]
      : []),
    ...previews.map((channel) => ({
      label: previews.length > 1 ? __('Preview {0}', [channel]) : __('Preview'),
      icon: 'lucide-eye',
      onClick: () => openBroadcastPart(record, { mode: 'preview', channel }),
    })),
    { label: __('Launch Broadcast'), icon: 'lucide-send', onClick: () => openBroadcastPart(record, { mode: 'launch' }) },
    menu,
  ])
}

async function openBroadcastPart(record, props) {
  if (await record.save()) openPart(BroadcastForm, { docname: record.doc.name, onChanged: record.reload, ...props })
}

function editPeople(record) {
  openPart(PeopleDialog, {
    people: parseRows(record.doc.individual_recipients),
    channels: channelRows(record.doc).map((row) => row.channel),
    save: async (rows) => {
      record.doc.individual_recipients = JSON.stringify(rows)
      const saved = await record.save()
      broadcastHeader(record)
      return saved
    },
  })
}

// Only channels that can send, and only accounts and templates that can be used
async function setChannelChoices(record) {
  const [available, emailAccounts] = await Promise.all([
    call(`${BROADCAST_API}.get_available_channels`).catch(() => null),
    call(`${BROADCAST_API}.sending_email_accounts`, { doctype: 'Email Account', txt: '', searchfield: 'name', start: 0, page_len: 100, filters: {} }).catch(() => null),
  ])
  const used = channelRows(record.doc).map((row) => row.channel)
  if (available) {
    const names = CHANNELS.filter((name) => available.channels?.includes(name.toLowerCase()) || used.includes(name))
    record.set('channels.channel', { options: names.map((name) => ({ label: name, value: name })) })
  }
  const filters = {
    whatsapp_account: { status: 'Active', needs_reauth: 0 },
    whatsapp_template: { msuite_disabled: 0, status: 'APPROVED', category: ['not in', ['AUTHENTICATION', 'OTP']] },
    email_template: { enabled: 1 },
    sms_account: { status: 'Active' },
  }
  if (emailAccounts) filters.email_account = { name: ['in', emailAccounts.map((row) => row[0] ?? row.name ?? row.value)] }
  // a grid's cells read `filters`, its row dialog `link_filters`
  for (const [field, value] of Object.entries(filters)) record.set(`channels.${field}`, { filters: value, link_filters: value })
}

// What "Field" of a Template Variables row offers: the list's columns and the record type's fields
async function loadVariableChoices(record) {
  const { doc } = record
  const state = stateOf(record)
  const { reference_doctype: doctype, recipient_source: source, recipient_list: list } = doc
  const [fields, columns] = await Promise.all([
    doctype ? call('crm.api.doc.get_fields', { doctype }).catch(() => []) : [],
    source === 'Recipient List' && list ? call(`${LIST_API}.get_list_columns`, { recipient_list: list }).catch(() => []) : [],
  ])
  // another choice was made meanwhile
  if (doctype !== record.doc.reference_doctype || list !== record.doc.recipient_list) return
  state.fields = doctype
    ? [{ value: 'name', label: __('ID (name)') }, ...fields.map((f) => ({ value: f.fieldname, label: `${__(f.label || f.fieldname)} (${f.fieldname})` }))]
    : []
  state.columns = [...PERSON_COLUMNS.map((c) => ({ ...c, label: __(c.label) })), ...(columns || [])]
  const options = [
    { label: '', value: '' },
    ...state.columns.map((c) => ({ value: c.value, label: __('{0} · from the list', [c.label]) })),
    ...state.fields.filter((f) => !state.columns.some((c) => c.value === f.value)),
  ]
  // a saved choice that is not offered any more stays readable
  for (const row of doc.template_variable_map || [])
    if (row.field && !options.some((o) => o.value === row.field)) options.push({ label: row.field, value: row.field })
  record.set('template_variable_map.field', { options })
}

const key = (text) => String(text || '').trim().toLowerCase().replace(/[\s-]+/g, '_')

// The variables a channel's template uses: { variable, field, value }, and the record type they come from
async function templateVariables({ channel, whatsapp_template, email_template }) {
  if (channel === 'WhatsApp' && whatsapp_template)
    return call(`${BROADCAST_API}.whatsapp_template_variables`, { template: whatsapp_template })
  if (channel === 'Email' && email_template) {
    const res = await call(`${BROADCAST_API}.email_template_variables`, { template: email_template, subject_override: '' })
    return { variables: (res?.variables || []).map((variable) => ({ variable })) }
  }
  return { variables: [] }
}

// A row for each variable the picked templates use, filled with what fits. Rows of a template that
// was picked before go, unless a person changed them.
async function syncVariables(record) {
  const { page } = record
  const state = stateOf(record)
  const found = await Promise.all(channelRows(page.doc).map((row) => templateVariables(row).catch(() => ({ variables: [] }))))
  const source = found.find((one) => VARIABLE_SOURCES.includes(one?.reference_doctype))?.reference_doctype
  if (source && !page.doc.reference_doctype) page.doc.reference_doctype = source
  await loadVariableChoices(record)
  const wanted = new Map(found.flatMap((one) => (one?.variables || []).map((v) => [v.variable, { ...v, source: one.reference_doctype }])))
  const isUntouched = (row) => state.added.get(row.name) === JSON.stringify([row.fill_type, row.field, row.value])
  const rows = (page.doc.template_variable_map || []).filter((row) => wanted.has((row.variable || '').trim()) || !isUntouched(row))
  const present = new Set(rows.map((row) => (row.variable || '').trim()))
  for (const [variable, details] of wanted) {
    if (present.has(variable)) continue
    const row = {
      name: Math.random().toString(36).slice(2, 12),
      __islocal: true,
      doctype: 'Broadcast Template Variable',
      parent: page.doc.name,
      parentfield: 'template_variable_map',
      parenttype: 'Broadcast',
      variable,
      ...fillFor(details, page.doc, state),
    }
    state.added.set(row.name, JSON.stringify([row.fill_type, row.field, row.value]))
    rows.push(row)
  }
  rows.forEach((row, index) => (row.idx = index + 1))
  page.doc.template_variable_map = rows
}

function fillFor({ variable, field, value, source }, doc, state) {
  if (value) return { fill_type: FIXED_TEXT, field: '', value }
  const names = [source === doc.reference_doctype ? field : '', variable]
  const match = names.find((name) => name && state.fields.some((f) => f.value === name))
  if (match) return { fill_type: FROM_FIELD, field: match, value: '' }
  const column = state.columns.find((c) => key(c.label) === key(variable) || c.value === variable)
  return column ? { fill_type: FROM_LIST, field: column.value, value: '' } : { fill_type: FROM_FIELD, field: '', value: '' }
}

const onTemplate = async (record) => {
  broadcastHeader(record)
  await syncVariables(record)
}

const FIELD_EVENTS = {
  Broadcast: {
    // the list belongs to the other source only, and the server refuses to save both
    recipient_source(record) {
      if (record.doc.recipient_source !== 'Recipient List') record.doc.recipient_list = null
      broadcastHeader(record)
      return loadVariableChoices(record)
    },
    recipient_list: loadVariableChoices,
    reference_doctype(record) {
      // rows filled from a field belonged to the old record type
      record.doc.template_variable_map = (record.doc.template_variable_map || []).filter((row) => row.fill_type && row.fill_type !== FROM_FIELD)
      return syncVariables(record)
    },
    // a channel's row keeps no field of another channel, which the server refuses
    channel(record, row) {
      const prefixes = { WhatsApp: ['email_', 'sms_', 'subject_', 'from_name'], Email: ['whatsapp_', 'sms_'], SMS: ['whatsapp_', 'email_', 'subject_', 'from_name'] }[row.channel] || []
      for (const field of Object.keys(row)) if (prefixes.some((prefix) => field.startsWith(prefix))) row[field] = null
      return onTemplate(record)
    },
    template: onTemplate,
    is_mpm(record) {
      record.set('products', { hidden: !channelRows(record.doc).some((row) => row.is_mpm) })
    },
    channels_remove: onTemplate,
    // a new row starts on a channel that is still free and can send
    channels_add(record, row) {
      const offered = record.page.fieldPropertyOverrides?.['channels.channel']?.options?.map((o) => o.value) || CHANNELS
      const taken = channelRows(record.doc).filter((other) => other !== row && other.name !== row.name).map((other) => other.channel)
      row.channel = offered.find((name) => !taken.includes(name)) || row.channel
      row.status = 'Draft'
    },
    // "Field" lists both kinds, so what is picked tells the kind
    variable_field(record, row) {
      const { columns } = stateOf(record)
      if (row.field) row.fill_type = columns.some((c) => c.value === row.field) ? FROM_LIST : FROM_FIELD
    },
  },
  'Recipient List': {
    list_name: renameList,
    // the grid's own new row has no place to type an address: the dialog checks it too
    contacts_add(record, row) {
      record.doc.contacts = record.doc.contacts.filter((other) => other.name !== row.name)
      return addContacts(record)
    },
  },
}
