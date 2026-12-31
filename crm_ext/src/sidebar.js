// Puts "Templates", "WhatsApp Flows", "Recipients", "Broadcasts" and "Unsubscribes" in Frappe CRM's sidebar, right after
// "Call Logs". CRM's sidebar list is fixed in its own code, so each item is a
// copy of CRM's own Call Logs item (same markup and classes) with its label,
// icon and link changed. CRM redraws its sidebar at times (collapse, route
// change), so the items are checked again after every change to the page.
// The items appear only when the subscription includes Campaigns.
//
// From CRM 16.11 an admin can add a row for any DocType ("Customize sidebar"). Such a row takes the
// place of ours: it opens the same page (see main.js), under the name and in the place the admin chose.
import LucideFileText from '~icons/lucide/file-text'
import LucideMailX from '~icons/lucide/mail-x'
import LucideSend from '~icons/lucide/send'
import LucideUsers from '~icons/lucide/users'
import LucideWorkflow from '~icons/lucide/workflow'
import { h, render } from 'vue'
import { crmListSection } from './crmLists.js'
import { SECTIONS, crmPath, sectionRouteNames } from './pages.js'
import { campaignsAccess, loadCampaignsAccess } from './stores/access.js'

const ICONS = { 'file-text': LucideFileText, workflow: LucideWorkflow, users: LucideUsers, send: LucideSend, 'mail-x': LucideMailX }
const ANCHOR_LABEL = 'Call Logs'
const MARK = 'data-msuite-item'
// frappe-ui SidebarItem's classes for its two states
const ACTIVE_CLASSES = ['bg-surface-elevation-3', 'text-ink-gray-8', 'shadow-sm']
const INACTIVE_CLASSES = ['text-ink-gray-6', 'hover:bg-surface-gray-2']

const tr = (text) => (window.__ ? window.__(text) : text)

export function startSidebar(router) {
  let queued = false
  const queue = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      sync(router)
    })
  }
  new MutationObserver((records) => {
    if (records.every((record) => isOurs(record.target))) return
    queue()
  }).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'data-state'],
  })
  router.afterEach(queue)
  // the rows wait for the plan check, so they never show and then vanish
  loadCampaignsAccess().then(queue)
  queue()
}

// Display only: the server checks each write against the plan
const shown = () => campaignsAccess.loaded && campaignsAccess.allowed

function isOurs(node) {
  const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement
  return Boolean(element?.closest(`[${MARK}]`))
}

function crmItems() {
  return [...document.querySelectorAll('[data-slot="sidebar-item"]')].filter(
    (el) => !el.hasAttribute(MARK),
  )
}

/** CRM's own row for a section's DocType, if it has one. */
function crmRow(items, section, router) {
  const path = crmPath(section)
  if (!path) return null
  const hrefs = [path, `/app${path}`].map((address) => router.resolve(address).href)
  return items.find((el) => hrefs.includes((el.querySelector('a') || el).getAttribute('href')?.split(/[?#]/)[0]))
}

function sync(router) {
  const items = crmItems()
  const route = router.currentRoute.value
  const isOpen = (section) => sectionRouteNames(section).includes(route.name) || crmListSection(route) === section
  const crmRows = new Map(SECTIONS.map((section) => [section, crmRow(items, section, router)]))
  // CRM marks a row by its own address, not by the page that it leads to
  for (const [section, row] of crmRows) if (row) setActive(row, isOpen(section))
  const anchor = items.find((el) => el.textContent.trim() === tr(ANCHOR_LABEL))
  const ours = [...document.querySelectorAll(`[${MARK}]`)]
  if (!anchor) {
    ours.forEach((el) => el.remove())
    return
  }
  // a CRM that already has these rows keeps them
  const crmLabels = items.map((el) => el.textContent.trim())
  const isCrms = (section) =>
    crmRows.get(section) || campaignsAccess.sidebarDoctypes.includes(section.doctype) || crmLabels.includes(tr(section.label))
  const sections = shown() ? SECTIONS.filter((section) => (!section.needs || campaignsAccess[section.needs]) && !isCrms(section)) : []

  const shape = labelShape(anchor)
  const inPlace =
    ours.length === sections.length &&
    ours.every((el, idx) => el.getAttribute(MARK) === sections[idx].listRoute) &&
    (ours.length === 0 || anchor.nextElementSibling === ours[0]) &&
    ours.every((el) => el.dataset.shape === shape)
  if (!inPlace) {
    ours.forEach((el) => el.remove())
    let after = anchor
    for (const section of sections) {
      const item = buildItem(anchor, section, router, shape)
      after.after(item)
      after = item
    }
  }
  for (const el of document.querySelectorAll(`[${MARK}]`)) {
    const section = SECTIONS.find((s) => s.listRoute === el.getAttribute(MARK))
    setActive(el, isOpen(section))
  }
}

// The classes of the label's wrapper change when the sidebar collapses.
function labelShape(item) {
  return item.querySelector('span.flex-1')?.className || ''
}

function buildItem(anchor, section, router, shape) {
  const item = anchor.cloneNode(true)
  item.setAttribute(MARK, section.listRoute)
  item.dataset.shape = shape
  for (const el of [item, ...item.querySelectorAll('*')]) {
    for (const attr of ['id', 'aria-describedby', 'aria-controls', 'aria-current', 'accesskey']) {
      el.removeAttribute(attr)
    }
  }
  const link = item.querySelector('a') || item
  link.setAttribute('href', router.resolve({ name: section.listRoute }).href)
  const label = item.querySelector('span.truncate')
  if (label) label.textContent = tr(section.label)
  const iconHolder = item.querySelector('span.grid') || item.querySelector('svg')?.parentElement
  if (iconHolder) {
    iconHolder.textContent = ''
    render(h(ICONS[section.icon], { class: 'size-4 text-ink-gray-7' }), iconHolder)
  }
  item.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    router.push({ name: section.listRoute })
  })
  return item
}

function setActive(item, active) {
  const state = active ? 'active' : 'inactive'
  if (item.dataset.state === state) return
  item.dataset.state = state
  item.classList.remove(...(active ? INACTIVE_CLASSES : ACTIVE_CLASSES))
  item.classList.add(...(active ? ACTIVE_CLASSES : INACTIVE_CLASSES))
  const link = item.querySelector('a')
  if (active) link?.setAttribute('aria-current', 'page')
  else link?.removeAttribute('aria-current')
}
