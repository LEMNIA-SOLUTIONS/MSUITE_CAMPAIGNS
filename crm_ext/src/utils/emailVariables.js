// The variables of an email: "{{ name }}", and places marked in brackets such as
// "[Person]", which people write or paste before they know the variable.

/** What every broadcast knows about a recipient. */
export const RECIPIENT_FIELDS = [
  { label: 'First name', value: 'first_name' },
  { label: 'Full name', value: 'recipient_name' },
  { label: 'Email address', value: 'email_address' },
]

const BRACKET = /\[([A-Za-z][^[\]<>{}\n]{0,39})\]/g
const VARIABLE = /\{\{-?\s*([A-Za-z_][\w.]*)[\s\S]*?\}\}/g
// tags, styles and comments, where brackets are code
const CODE = /(<!--[\s\S]*?-->|<style\b[\s\S]*?<\/style>|<[^>]*>)/gi

const plain = (text) => text.replace(/&nbsp;|\u00a0/g, ' ').replace(/&amp;/g, '&')

/** Changes only the text of HTML, between its tags. */
const inText = (html, change) => html.split(CODE).map((part, idx) => (idx % 2 ? part : change(part))).join('')

/** [{ key, label, name }] in the order they appear; `name` is set for a {{ variable }}. */
export function findVariables(subject, body) {
  const found = new Map()
  const add = (at, key, label, name = '') => found.has(key) || found.set(key, { at, key, label, name })
  const scan = (text, offset, isHtml) => {
    for (const match of text.matchAll(VARIABLE)) add(offset + match.index, `{{${match[1]}}}`, `{{ ${match[1]} }}`, match[1])
    // the same length, so the order stays right
    const words = isHtml ? text.replace(CODE, (code) => ' '.repeat(code.length)) : text
    for (const match of words.matchAll(BRACKET)) add(offset + match.index, `[${plain(match[1])}]`, `[${plain(match[1])}]`)
  }
  scan(subject || '', 0, false)
  scan(body || '', (subject || '').length, true)
  return [...found.values()].sort((a, b) => a.at - b.at)
}

/** "[Year 1 amount]" as a variable: "{{ year_1_amount }}". */
export function bracketName(label) {
  const name = label.replace(/^\[|\]$/g, '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')
  return /^[a-z]/.test(name) ? name : ''
}

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** `text` with a variable filled from a field, or replaced by the same words for everyone. */
export function fillVariable(text, variable, { field, words }, isHtml) {
  const fixed = words === undefined ? '' : isHtml ? escapeHtml(words) : words
  if (variable.name) {
    return (text || '').replace(VARIABLE, (whole, name) => {
      if (name !== variable.name) return whole
      // the rest of it, such as "or 'your team'", stays
      return field ? whole.replace(name, () => field) : fixed
    })
  }
  const change = (part) => part.replace(BRACKET, (whole, name) => (`[${plain(name)}]` === variable.key ? (field ? `{{ ${field} }}` : fixed) : whole))
  return isHtml ? inText(text || '', change) : change(text || '')
}
