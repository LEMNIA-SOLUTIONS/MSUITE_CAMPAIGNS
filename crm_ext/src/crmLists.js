// From CRM 16.11, Broadcasts, Recipients and Unsubscribes show in CRM's own list page: its filters, sort, saved
// views and columns. A list script of ours (setup/crm_list_scripts.py) makes its Create button
// open our own form instead of a small empty dialog, and adds our Delete. A saved record opens in
// CRM's own record page (see crmRecords.js).
//
// Our own pages still show on an older CRM, when an admin turned the script off, and, as the
// "Locked" page, when the plan does not include Campaigns. Unsubscribes also keeps ours for users
// who may not read its records themselves.
import { call, dayjs } from 'frappe-ui'
import { SECTIONS, crmPath } from './pages.js'
import { campaignsAccess, loadCampaignsAccess } from './stores/access.js'
import { askToDelete } from './utils/deleteRecords.js'

const CRM_LIST = 'Generic List'
const CRM_RECORD = 'Generic Record'
const UNSUBSCRIBE = 'Email Unsubscribe'

const usesCrmList = (section) => campaignsAccess.allowed && campaignsAccess.crmLists.includes(section.doctype)
const usesCrmRecord = (section) => campaignsAccess.allowed && campaignsAccess.crmRecords.includes(section.doctype)

// our "new" address of an unsubscribe opens the list's Create dialog, once the list is there
let openCreate = false

/** The section whose CRM list or record `route` is, if any. */
export function crmSection(route) {
  if (![CRM_LIST, CRM_RECORD].includes(route.name)) return undefined
  return SECTIONS.find((section) => section.crmList && crmPath(section) === `/${route.params.slug}`)
}

/** Whether `route` is a record that shows our form in CRM's page. */
export function showsForm(route) {
  const section = route.name === CRM_RECORD && crmSection(route)
  return Boolean(section) && section.doctype !== UNSUBSCRIBE
}

/** Where an address leads instead, or undefined when it is the right one. */
function otherPage(to) {
  const record = SECTIONS.find((section) => section.crmList && section.recordRoute === to.name)
  if (record && usesCrmRecord(record)) {
    if (to.params.docname !== 'new') return { name: CRM_RECORD, params: { slug: crmPath(record).slice(1), name: to.params.docname }, query: to.query, hash: to.hash }
    if (record.doctype !== UNSUBSCRIBE || !usesCrmList(record)) return undefined
    openCreate = true
    return { path: crmPath(record) }
  }
  const ours = SECTIONS.find((section) => section.crmList && section.listRoute === to.name)
  if (ours && usesCrmList(ours)) return { path: crmPath(ours), query: to.query, hash: to.hash }
  const crms = crmSection(to)
  if (crms && to.name === CRM_RECORD) {
    return usesCrmRecord(crms) ? undefined : { name: crms.recordRoute, params: { docname: to.params.name } }
  }
  if (crms && !usesCrmList(crms)) return { name: crms.listRoute }
  return undefined
}

export function startCrmLists(router) {
  if (!router.hasRoute(CRM_LIST)) return
  const isOurs = (to) => crmSection(to) || SECTIONS.some((section) => section.crmList && [section.listRoute, section.recordRoute].includes(to.name))
  router.beforeEach(async (to) => {
    if (!isOurs(to)) return undefined
    await loadCampaignsAccess()
    return otherPage(to)
  })
  // the page CRM opened before this script was there
  Promise.all([loadCampaignsAccess(), router.isReady()]).then(() => {
    const target = otherPage(router.currentRoute.value)
    if (target) router.replace(target).catch(() => {})
  })
}

// What the list of one DocType has of its own
const EXTRAS = {
  'Email Unsubscribe': (controller) => {
    controller.create = () => askForAddress(controller)
    // the added values come from broadcast/crm_unsubscribe_list.py
    controller.columns = [
      {
        fieldname: 'unsubscribed_at',
        format: (value, row) => {
          const time = value || row.msuite_unsubscribed_at
          return time ? dayjs(time).format('D MMM YYYY, h:mm a') : ''
        },
      },
      { fieldname: 'source_broadcast', format: (value, row) => row.msuite_broadcast_title || value || '' },
    ]
  },
}

// Unsubscribes an address by hand, in CRM's own form dialog. An error keeps the dialog open.
function askForAddress(controller) {
  return controller.formDialog({
    title: __('Unsubscribe an address'),
    doctype: 'Email Unsubscribe',
    size: 'sm',
    fields: [
      {
        fieldname: 'email',
        fieldtype: 'Data',
        label: __('Email'),
        placeholder: __('name@example.com'),
        description: __('No broadcast emails go to this address, and its leads and contacts are marked unsubscribed.'),
        reqd: 1,
      },
    ],
    submitLabel: __('Unsubscribe'),
    async onSubmit({ email }) {
      const res = await call('msuite_campaigns.broadcast.api.v1.unsubscribes.add_unsubscribe', { email: (email || '').trim() }).catch((err) => {
        // the dialog shows an error's message, which is technical in the one `call` throws
        throw new Error(err.messages?.[0] || __('Could not unsubscribe {0}', [email]))
      })
      controller.toast.success(__('{0} is unsubscribed', [email]))
      if (res?.name) controller.router.push({ name: 'Unsubscribe', params: { docname: res.name } })
    },
  })
}

/** Sets up CRM's list page of a DocType; called by its list script with the script's controller. */
window.msuiteCrmList = function setUpList(controller, doctype) {
  const section = SECTIONS.find((one) => one.doctype === doctype)
  if (!section) return
  controller.create = () => controller.router.push({ name: section.recordRoute, params: { docname: 'new' } })
  EXTRAS[doctype]?.(controller)
  controller.bulkActions = [
    ...controller.bulkActions,
    {
      label: 'Delete',
      onClick: ({ list, selections, unselectAll, toast, $dialog }) => {
        const records = list?.data?.records || []
        askToDelete({
          section,
          names: [...selections],
          titleOf: (name) => records.find((record) => record.name === name)?.[section.searchField],
          dialog: $dialog,
          toast,
          onDone: () => {
            unselectAll()
            list?.reload()
          },
        })
      },
    },
  ]
  if (openCreate && doctype === UNSUBSCRIBE) {
    openCreate = false
    controller.create()
  }
}

// CRM shows a stored status as it is; people read this one as in `statusLabel`
const words = window.translated_messages
if (words) words['Partially Failed'] ??= words['Partially Completed'] || 'Partially Completed'
