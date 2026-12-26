// Which records can fill a template's variables, their fields, and how a WhatsApp
// template stores the field of each variable.
import { call } from 'frappe-ui'

/** The DocTypes a broadcast can read a recipient's values from (its Reference Doctype). */
export const SOURCES = [
  { label: 'Lead', value: 'CRM Lead' },
  { label: 'Deal', value: 'CRM Deal' },
  { label: 'Contact', value: 'Contact' },
  { label: 'Organization', value: 'CRM Organization' },
]

/** Every DocType with records of its own, for templates that automations also send. */
export async function loadDocTypes() {
  const found = await call('frappe.desk.search.search_link', {
    doctype: 'DocType',
    txt: '',
    // a child table or a settings page has no record of a person
    filters: { istable: 0, issingle: 0 },
    page_length: 5000,
  })
  return found.map((row) => ({ label: __(row.label || row.value), value: row.value })).sort((a, b) => a.label.localeCompare(b.label))
}

// Fields with no text to put in a message, or that must stay secret
const UNUSABLE = new Set([
  'Table', 'Table MultiSelect', 'Password', 'HTML', 'HTML Editor', 'Text Editor', 'Markdown Editor', 'Code', 'JSON',
  'Signature', 'Attach', 'Attach Image', 'Image', 'Geolocation', 'Check', 'Color', 'Icon', 'Barcode', 'Button',
])

/** [{ label, value }] of a DocType's usable fields, in label order. */
export async function loadFields(doctype) {
  if (!doctype) return []
  const fields = await call('crm.api.doc.get_fields', { doctype })
  return fields
    .filter((f) => f.label && !f.hidden && !UNUSABLE.has(f.fieldtype))
    .map((f) => ({ label: __(f.label), value: f.fieldname }))
    .sort((a, b) => a.label.localeCompare(b.label))
}

/** Select options, with the current value added when the list does not have it. */
export function withCurrent(options, current) {
  const list = options.map((o) => ({ label: __(o.label), value: o.value }))
  return !current || list.some((o) => o.value === current) ? list : [...list, { label: current, value: current }]
}

const VARIABLE = /\{\{([\p{L}\p{N}_]+)\}\}/gu
export const isNumber = (name) => /^\d+$/.test(name)

/** Each variable of a message once: numbers in number order, names as they appear. */
export function variableNames(message) {
  const names = [...new Set([...(message || '').matchAll(VARIABLE)].map((m) => m[1]))]
  return names.every(isNumber) ? names.sort((a, b) => a - b) : names
}

/** The message with each variable replaced; one for which `replace` gives null stays as it is. */
export function replaceVariables(message, replace) {
  return (message || '').replace(VARIABLE, (whole, name) => replace(name) ?? whole)
}

/** One value per variable as the template stores them: "a,b", or "name=a,other=b" for named ones. */
export function joinValues(names, values) {
  const list = names.map((name) => [name, (values[name] || '').trim()])
  if (!names.every(isNumber)) return list.filter(([, value]) => value).map(([name, value]) => `${name}=${value}`).join(',')
  return list.some(([, value]) => value) ? list.map(([, value]) => value).join(',') : ''
}

/** The reverse of joinValues. */
export function splitValues(names, text) {
  const parts = (text || '').split(',')
  if (names.every(isNumber)) return Object.fromEntries(names.map((name, idx) => [name, (parts[idx] || '').trim()]))
  const byName = Object.fromEntries(parts.map((part) => [part.split('=')[0].trim(), part.slice(part.indexOf('=') + 1).trim()]))
  return Object.fromEntries(names.map((name) => [name, byName[name] || '']))
}
