// The quick filters of the added lists: how a field is shown, and what a
// value in it matches.

const NUMBER_TYPES = ['Int', 'Float', 'Currency', 'Percent']

/**
 * A CRM quick filter field as a filter box:
 * - Select with options, Check: a dropdown, matched exactly;
 * - Select whose options are filled per record (none on the field): a text box;
 * - numbers: a number box, matched exactly (a "1" must not find 10 or 21);
 * - Date and Datetime: a date picker, matching that whole day;
 * - anything else: a text box matching part of the value.
 */
export function asFilter(field) {
  const base = { key: field.fieldname, label: field.label, fieldtype: field.fieldtype }
  if (field.fieldtype === 'Select') {
    const options = (field.options || []).filter((o) => o && o.value)
    if (options.length) return { ...base, type: 'select', options }
    return { ...base, type: 'text', options: [] }
  }
  if (field.fieldtype === 'Check') {
    return {
      ...base,
      type: 'select',
      options: [
        { label: 'Yes', value: '1' },
        { label: 'No', value: '0' },
      ],
    }
  }
  if (NUMBER_TYPES.includes(field.fieldtype)) return { ...base, type: 'number', options: [] }
  if (['Date', 'Datetime'].includes(field.fieldtype)) return { ...base, type: 'date', options: [] }
  return { ...base, type: 'text', options: [] }
}

/** The input type of a filter's text box. */
export function inputType(filter) {
  return { number: 'number', date: 'date' }[filter.type] || 'text'
}

/** A Frappe list filter for a filter box's value. */
export function toCondition(filter, value) {
  if (filter.type === 'select' || filter.type === 'number') return [filter.key, '=', value]
  if (filter.type === 'date') {
    return filter.fieldtype === 'Datetime' ? [filter.key, 'between', [value, value]] : [filter.key, '=', value]
  }
  return [filter.key, 'like', `%${value}%`]
}
