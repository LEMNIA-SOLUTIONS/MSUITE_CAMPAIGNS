// Puts "Recipients", "Broadcasts" and "Unsubscribes" in Frappe CRM's sidebar, right after
// "Call Logs". CRM's sidebar list is fixed in its own code, so each item is a
// copy of CRM's own Call Logs item (same markup and classes) with its label,
// icon and link changed. CRM redraws its sidebar at times (collapse, route
// change), so the items are checked again after every change to the page.
import LucideLock from '~icons/lucide/lock'
import LucideMailX from '~icons/lucide/mail-x'
import LucideSend from '~icons/lucide/send'
import LucideUsers from '~icons/lucide/users'
import { h, render } from 'vue'
import { SECTIONS } from './pages.js'
import { campaignsAccess, loadCampaignsAccess } from './stores/access.js'

const ICONS = { users: LucideUsers, send: LucideSend, 'mail-x': LucideMailX }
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
  // Without Campaigns on the subscription the rows show a lock
  loadCampaignsAccess().then(queue)
  queue()
}

const locked = () => campaignsAccess.loaded && !campaignsAccess.allowed

function isOurs(node) {
  const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement
  return Boolean(element?.closest(`[${MARK}]`))
}

function crmItems() {
  return [...document.querySelectorAll('[data-slot="sidebar-item"]')].filter(
    (el) => !el.hasAttribute(MARK),
  )
}

function sync(router) {
  const items = crmItems()
  const anchor = items.find((el) => el.textContent.trim() === tr(ANCHOR_LABEL))
  const ours = [...document.querySelectorAll(`[${MARK}]`)]
  if (!anchor) {
    ours.forEach((el) => el.remove())
    return
  }
  // a CRM that already has these rows (its own configurable sidebar) keeps them
  const crmLabels = items.map((el) => el.textContent.trim())
  const sections = SECTIONS.filter((section) => !crmLabels.includes(tr(section.label)))

  const shape = labelShape(anchor)
  const inPlace =
    ours.length === sections.length &&
    ours.every((el, idx) => el.getAttribute(MARK) === sections[idx].listRoute) &&
    (ours.length === 0 || anchor.nextElementSibling === ours[0]) &&
    ours.every((el) => el.dataset.shape === shape) &&
    ours.every((el) => el.dataset.locked === String(locked()))
  if (!inPlace) {
    ours.forEach((el) => el.remove())
    let after = anchor
    for (const section of sections) {
      const item = buildItem(anchor, section, router, shape)
      after.after(item)
      after = item
    }
  }
  const current = router.currentRoute.value.name
  for (const el of document.querySelectorAll(`[${MARK}]`)) {
    const section = SECTIONS.find((s) => s.listRoute === el.getAttribute(MARK))
    setActive(el, [section.listRoute, section.recordRoute].includes(current))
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
  item.dataset.locked = String(locked())
  for (const el of [item, ...item.querySelectorAll('*')]) {
    for (const attr of ['id', 'aria-describedby', 'aria-controls', 'aria-current', 'accesskey']) {
      el.removeAttribute(attr)
    }
  }
  const link = item.querySelector('a') || item
  link.setAttribute('href', router.resolve({ name: section.listRoute }).href)
  const label = item.querySelector('span.truncate')
  if (label) label.textContent = tr(section.label)
  if (locked()) {
    item.title = tr('Not in your subscription')
    // after the label, hidden with it when the sidebar is collapsed
    const lock = document.createElement('span')
    lock.className = 'ml-auto shrink-0'
    render(h(LucideLock, { class: 'size-3.5 text-ink-gray-5' }), lock)
    if (label) label.after(lock)
  }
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
