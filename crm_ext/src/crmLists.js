// From CRM 16.11, Broadcasts and Recipients show in CRM's own list page: its filters, sort, saved
// views and columns. A list script of ours (setup/crm_list_scripts.py) makes its Create button open
// our full page instead of a small empty dialog, and adds our Delete. A record opens our page too
// (see openOurPages in main.js).
//
// Our own list still shows on an older CRM, when an admin turned the script off, and, as the
// "Locked" page, when the plan does not include Campaigns.
import { SECTIONS, crmPath } from './pages.js'
import { campaignsAccess, loadCampaignsAccess } from './stores/access.js'
import { askToDelete } from './utils/deleteRecords.js'

const CRM_LIST = 'Generic List'

const usesCrmList = (section) => campaignsAccess.allowed && campaignsAccess.crmLists.includes(section.doctype)

/** The section whose CRM list `route` is, if any. */
export function crmListSection(route) {
  if (route.name !== CRM_LIST) return undefined
  return SECTIONS.find((section) => section.crmList && crmPath(section) === `/${route.params.slug}`)
}

/** Where a list address leads instead, or undefined when it is the right one. */
function otherList(to) {
  const ours = SECTIONS.find((section) => section.crmList && section.listRoute === to.name)
  if (ours && usesCrmList(ours)) return { path: crmPath(ours), query: to.query, hash: to.hash }
  const crms = crmListSection(to)
  if (crms && !usesCrmList(crms)) return { name: crms.listRoute }
  return undefined
}

export function startCrmLists(router) {
  if (!router.hasRoute(CRM_LIST)) return
  const isList = (to) => crmListSection(to) || SECTIONS.some((section) => section.crmList && section.listRoute === to.name)
  router.beforeEach(async (to) => {
    if (!isList(to)) return undefined
    await loadCampaignsAccess()
    return otherList(to)
  })
  // the list CRM opened before this script was there
  Promise.all([loadCampaignsAccess(), router.isReady()]).then(() => {
    const target = otherList(router.currentRoute.value)
    if (target) router.replace(target).catch(() => {})
  })
}

/** Sets up CRM's list page of a DocType; called by its list script with the script's controller. */
window.msuiteCrmList = function setUpList(controller, doctype) {
  const section = SECTIONS.find((one) => one.doctype === doctype)
  if (!section) return
  controller.create = () => controller.router.push({ name: section.recordRoute, params: { docname: 'new' } })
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
}

// CRM shows a stored status as it is; people read this one as in `statusLabel`
const words = window.translated_messages
if (words) words['Partially Failed'] ??= words['Partially Completed'] || 'Partially Completed'
