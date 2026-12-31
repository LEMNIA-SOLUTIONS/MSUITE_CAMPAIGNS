// From CRM 16.11, a broadcast, recipient list or unsubscribe opens in CRM's own record page. Our
// record script of the DocType (setup/crm_list_scripts.py) calls `msuiteCrmRecord` here.
//
// A broadcast or recipient list shows our own form in place of CRM's Details tab, with its buttons in
// CRM's header; the Activity and Attachments tabs are CRM's. An unsubscribe keeps CRM's fields.
//
// Older CRMs, and sites where an admin turned the script off, show our own record pages.
import UnsubscribeLinks from '@/components/UnsubscribeLinks.vue'
import { call } from 'frappe-ui'
import { SECTIONS, crmPath } from './pages.js'
import { crmComponent, crmHeaderBox } from './parts.js'
import { confirmDeleteRecord } from './utils/deleteRecord.js'
import { globalStore } from './stores/global.js'

const UNSUBSCRIBE_API = 'msuite_campaigns.broadcast.api.v1.unsubscribes'

const messageOf = (err, fallback) => err.messages?.[0] || fallback

/** Called by the record script of a DocType when the record shows or was saved. */
window.msuiteCrmRecord = function onRecord(controller, doctype) {
  const section = SECTIONS.find((one) => one.doctype === doctype)
  // CRM keeps this for as long as it knows the record
  const page = controller._originalDocumentContext
  if (!section || !page.doc) return undefined
  if (doctype === 'Email Unsubscribe') return unsubscribePage({ controller, section, doc: page.doc })
  return formPage(controller, section, page)
}

// --- broadcast and recipient list: our form ---

// the tab and header of each record, made once: another component would lose what was typed
const formPages = new WeakMap()

function formPage(controller, section, page) {
  if (!formPages.has(page)) formPages.set(page, makeFormPage(controller, section, page))
  const { form, buttons } = formPages.get(page)
  controller.header = [{ name: 'msuite_buttons', component: buttons }]
  controller.tabs = [
    // not a patch of CRM's Details, which a phone shows in a sheet instead of a tab
    { name: 'msuite_form', label: __('Details'), icon: 'lucide-file-text', component: form },
    { name: 'Details', condition: false },
  ]
  controller.tabOrder = ['msuite_form']
}

function makeFormPage(controller, section, page) {
  let reload = () => page.reload()
  const { name } = page.doc
  return {
    form: crmComponent(controller.h, section.form, () => ({ docname: name, onChanged: () => reload() }), { keep: true }),
    buttons: crmHeaderBox(controller.h, (crmReload) => (reload = crmReload)),
  }
}

// --- unsubscribe: CRM's fields, with our buttons ---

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

function deleteItem({ section, doc, controller }) {
  return {
    label: __('Delete'),
    icon: 'lucide-trash-2',
    onClick: () =>
      confirmDeleteRecord({
        name: doc.name,
        label: doc.email,
        method: section.deleteMethod,
        note: section.deleteOneNote,
        unlinkNote: section.unlinkOneNote,
        onDeleted: () => controller.router.push(crmPath(section)),
      }),
  }
}

async function unsubscribePage(record) {
  const { controller, doc } = record
  const remove = inMenu([deleteItem(record)])
  setHeader(controller, [remove])
  // Frappe refuses to untick it; Re-subscribe is the way back
  controller.setFieldProperties('global_unsubscribe', { read_only: Boolean(doc.global_unsubscribe) })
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
