// Shows a red "Unsubscribed" badge beside the Email field in the side panel
// of a CRM Lead or Deal whose address is unsubscribed from broadcast emails.
// It reads the record's Email Unsubscribed field (crm_unsubscribe_flag.py).
// CRM redraws its side panel at times, so the badge is put back after every
// change to the page, and read again when the email address changes.
import { Badge, call } from 'frappe-ui'
import { h, render } from 'vue'

const FIELD = 'email_unsubscribed'
const MARK = 'data-msuite-unsubscribed-email'
// CRM route name -> [DocType, route param]
const RECORD_ROUTES = { Lead: ['CRM Lead', 'leadId'], Deal: ['CRM Deal', 'dealId'] }

const tr = (text) => (window.__ ? window.__(text) : text)

// { doctype, name, email, unsubscribed } for the open record, or null
let current = null
let loading = false

export function startUnsubscribedEmailBadge(router) {
  const refresh = () => {
    const route = router.currentRoute.value
    const target = RECORD_ROUTES[route.name]
    current = target ? { doctype: target[0], name: route.params[target[1]], email: null, unsubscribed: false } : null
    load()
  }

  let queued = false
  new MutationObserver((records) => {
    if (queued || !current || records.every((r) => isOurs(r.target))) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      // the address was edited: read the flag again
      const row = emailRow()
      const shown = (row?.querySelector('input')?.value || '').trim().toLowerCase()
      if (current?.email !== null && shown && shown !== current.email) load()
      else place()
    })
  }).observe(document.body, { childList: true, subtree: true, characterData: true })
  router.afterEach(refresh)
  refresh()
}

function load() {
  place()
  if (!current || loading) return
  const asked = current
  loading = true
  call('frappe.client.get_value', { doctype: asked.doctype, filters: asked.name, fieldname: ['email', FIELD] })
    .then((values) => {
      if (current !== asked) return
      asked.email = (values?.email || '').trim().toLowerCase()
      asked.unsubscribed = Boolean(values?.[FIELD])
    })
    .catch(() => {})
    .finally(() => {
      loading = false
      place()
    })
}

function isOurs(node) {
  const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement
  return Boolean(element?.closest(`[${MARK}]`))
}

// The side panel row whose label is "Email"
function emailRow() {
  for (const label of document.querySelectorAll('.field .truncate.text-ink-gray-5')) {
    if (label.textContent.trim() === tr('Email')) return label.closest('.field')
  }
  return null
}

function place() {
  const existing = document.querySelector(`[${MARK}]`)
  const row = current?.unsubscribed ? emailRow() : null
  const host = row?.querySelector('.ml-1') || row?.lastElementChild
  if (!host) {
    existing?.remove()
    return
  }
  if (existing && existing.parentElement === host) return
  existing?.remove()
  const el = document.createElement('span')
  el.setAttribute(MARK, '')
  el.className = 'inline-flex shrink-0'
  el.title = tr('This email address is unsubscribed from broadcast emails.')
  render(h(Badge, { theme: 'red', variant: 'subtle', label: tr('Unsubscribed') }), el)
  host.appendChild(el)
}
