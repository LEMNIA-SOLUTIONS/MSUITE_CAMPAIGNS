// Shows a red "Unsubscribed" badge in the header of a CRM Lead or Deal whose
// email address is unsubscribed from broadcast emails, next to the record's
// name. The badge opens the unsubscribe record. CRM redraws its header at
// times, so the badge is put back after every change to the page.
import { Badge, call } from 'frappe-ui'
import { h, render } from 'vue'

const API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribe_status'
const MARK = 'data-msuite-unsubscribed'
// CRM route name -> [DocType, route param]
const RECORD_ROUTES = { Lead: ['CRM Lead', 'leadId'], Deal: ['CRM Deal', 'dealId'] }

const tr = (text, args) =>
  window.__ ? window.__(text, args) : text.replace(/\{(\d+)\}/g, (_, i) => args?.[i])

// { key: 'CRM Lead/<name>', data: response or null while loading }
let current = null

export function startUnsubscribeBadge(router) {
  const refresh = () => {
    const route = router.currentRoute.value
    const target = RECORD_ROUTES[route.name]
    if (!target) {
      current = null
      place(router)
      return
    }
    const [doctype, param] = target
    const name = route.params[param]
    const key = `${doctype}/${name}`
    current = { key, data: null }
    place(router)
    call(API, { doctype, name })
      .then((data) => {
        if (current?.key !== key) return
        current.data = data
        place(router)
      })
      .catch(() => {})
  }

  let queued = false
  new MutationObserver(() => {
    if (queued || !current?.data?.unsubscribed) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      place(router)
    })
  }).observe(document.body, { childList: true, subtree: true })
  router.afterEach(refresh)
  refresh()
}

// The left side of CRM's header, where the breadcrumbs are
function headerLeft() {
  return document.querySelector('#app-header header > div')
}

function place(router) {
  const existing = document.querySelector(`[${MARK}]`)
  const host = headerLeft()
  if (!current?.data?.unsubscribed || !host) {
    existing?.remove()
    return
  }
  if (existing && existing.parentElement === host && existing.dataset.key === current.key) return
  existing?.remove()

  const { record, email } = current.data
  const el = document.createElement(record ? 'button' : 'span')
  el.setAttribute(MARK, '')
  el.dataset.key = current.key
  el.className = 'inline-flex shrink-0 items-center'
  el.title = record
    ? tr('{0} is unsubscribed from broadcast emails. Click to see when and where from.', [email])
    : tr('{0} opted out of email on their Contact.', [email])
  if (record) {
    el.type = 'button'
    // CRM styles every <button>; keep this one bare
    el.style.cssText = 'height:auto;padding:0;border:0;background:transparent;cursor:pointer'
    el.addEventListener('click', () => router.push({ name: 'Unsubscribe', params: { docname: record } }))
  }
  render(h(Badge, { theme: 'red', variant: 'subtle', label: tr('Unsubscribed') }), el)
  host.appendChild(el)
}
