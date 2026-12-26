// The filters of the export dialog: the conditions a field offers, and what Frappe gets for them.

const NUMBERS = ['Int', 'Float', 'Currency', 'Percent', 'Duration', 'Rating']
const TEXTS = ['Data', 'Small Text', 'Text', 'Long Text', 'Text Editor', 'HTML Editor', 'Markdown Editor', 'Code', 'JSON', 'Dynamic Link', 'Read Only']

// Fields that every record has but its DocType does not list
export const STANDARD_FIELDS = [
  { fieldname: 'name', label: 'ID', fieldtype: 'Data' },
  { fieldname: 'owner', label: 'Created By', fieldtype: 'Link', options: 'User' },
  { fieldname: 'creation', label: 'Created On', fieldtype: 'Datetime' },
  { fieldname: 'modified', label: 'Last Updated On', fieldtype: 'Datetime' },
  { fieldname: 'modified_by', label: 'Last Updated By', fieldtype: 'Link', options: 'User' },
]

const CONDITIONS = {
  '=': 'Equals',
  '!=': 'Not Equals',
  like: 'Like',
  'not like': 'Not Like',
  in: 'In',
  'not in': 'Not In',
  is: 'Is',
  '>': '>',
  '<': '<',
  '>=': '>=',
  '<=': '<=',
  between: 'Between',
  timespan: 'Timespan',
}

export const TIMESPANS = [
  'today',
  'yesterday',
  'this week',
  'last week',
  'last 7 days',
  'last 30 days',
  'this month',
  'last month',
  'this quarter',
  'last quarter',
  'this year',
  'last year',
]

/** The conditions of a field, as dropdown options. The first is the one a new filter starts with. */
export function conditionsFor({ fieldtype }) {
  let keys = ['=', '!=', 'like', 'not like', 'in', 'not in', 'is']
  if (fieldtype === 'Check') keys = ['=']
  else if (fieldtype === 'Select') keys = ['=', '!=', 'in', 'not in', 'is']
  else if (NUMBERS.includes(fieldtype)) keys = ['=', '!=', '>', '<', '>=', '<=']
  else if (fieldtype === 'Date') keys = ['between', 'timespan', '=', '>', '<', '>=', '<=', 'is']
  // a date and time never equals a day
  else if (fieldtype === 'Datetime') keys = ['between', 'timespan', '>', '<', 'is']
  else if (TEXTS.includes(fieldtype)) keys = ['like', 'not like', '=', '!=', 'in', 'not in', 'is']
  return keys.map((value) => ({ value, label: CONDITIONS[value] }))
}

/** What the value box of a filter is: select, link, dates (from and to), date, number, or text. */
export function valueKind(field, condition) {
  if (condition === 'is' || condition === 'timespan' || field.fieldtype === 'Check') return 'select'
  if (condition === 'between') return 'dates'
  if (condition === 'in' || condition === 'not in' || condition.includes('like')) return 'text'
  if (field.fieldtype === 'Select') return 'select'
  if (field.fieldtype === 'Link') return 'link'
  if (field.fieldtype === 'Date' || field.fieldtype === 'Datetime') return 'date'
  return NUMBERS.includes(field.fieldtype) ? 'number' : 'text'
}

/** The choices of a value box that is a dropdown. */
export function valueOptions(field, condition) {
  if (condition === 'is') return [{ label: 'Set', value: 'set' }, { label: 'Not Set', value: 'not set' }]
  if (condition === 'timespan') return TIMESPANS.map((value) => ({ label: value[0].toUpperCase() + value.slice(1), value }))
  if (field.fieldtype === 'Check') return [{ label: 'Yes', value: '1' }, { label: 'No', value: '0' }]
  return String(field.options || '').split('\n').filter(Boolean).map((value) => ({ label: value, value }))
}

/** A Frappe filter for a row { fieldname, condition, value, to }, or null while it has no value. */
export function toFilter({ fieldname, condition, value, to }) {
  const text = String(value ?? '').trim()
  if (condition === 'between') return text && to ? [fieldname, condition, [text, to]] : null
  if (!text) return null
  if (condition === 'in' || condition === 'not in') {
    const values = text.split(',').map((part) => part.trim()).filter(Boolean)
    return values.length ? [fieldname, condition, values] : null
  }
  if (condition.includes('like')) return [fieldname, condition, text.includes('%') ? text : `%${text}%`]
  return [fieldname, condition, text]
}

/** The row for a filter of the list, see toCondition in quickFilters.js. */
export function fromFilter([fieldname, condition, value]) {
  if (condition === 'between') return { fieldname, condition, value: value[0], to: value[1] }
  if (condition === 'like') return { fieldname, condition, value: String(value).replace(/^%|%$/g, ''), to: '' }
  return { fieldname, condition, value: String(value), to: '' }
}
