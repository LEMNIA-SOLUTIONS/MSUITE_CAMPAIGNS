import { call } from 'frappe-ui'

const DOCTYPE = 'Recipient List'

async function freeListName(base) {
  const rows = await call('frappe.client.get_list', {
    doctype: DOCTYPE,
    filters: { name: ['like', `${base}%`] },
    fields: ['name'],
    limit_page_length: 0,
  })
  const taken = rows.map((row) => row.name.toLowerCase())
  let name = base
  for (let n = 2; taken.includes(name.toLowerCase()); n++) name = `${base} ${n}`
  return name
}

/** Saves `contacts` as a new recipient list named after the broadcast; gives its name. */
export async function listFromContacts(title, contacts) {
  const list_name = await freeListName(__('{0} contacts', [(title || '').trim().slice(0, 100) || __('Uploaded')]))
  const list = await call('frappe.client.insert', { doc: { doctype: DOCTYPE, list_name, source: 'CSV Upload', contacts } })
  return list.name
}

/** The people added by hand to a broadcast, a row for each address, as contacts of a list. */
export function peopleAsContacts(rows) {
  const byPerson = new Map()
  for (const [index, row] of rows.entries()) {
    const id = row.person || `row ${index}`
    const contact = byPerson.get(id) || { full_name: row.recipient_name || '' }
    contact[row.address.includes('@') ? 'raw_email' : 'raw_phone'] = row.address
    byPerson.set(id, contact)
  }
  return [...byPerson.values()]
}
