// A call-to-action button for an email template, made from a text and a link:
// table-based HTML with inline styles, the kind of button that shows the same in
// Gmail, Outlook and Apple Mail. Its link is tracked like any other link.

export const BUTTON_COLOURS = [
  { label: 'Blue', value: '#2563eb' },
  { label: 'Green', value: '#16a34a' },
  { label: 'Orange', value: '#ea580c' },
  { label: 'Red', value: '#dc2626' },
  { label: 'Black', value: '#111827' },
]

export const BUTTON_POSITIONS = ['left', 'center', 'right']

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * The link a button goes to: a web address (https:// is added when left out),
 * mailto:, tel:, or a template variable such as {{ event_url }}.
 * Returns '' for an empty value and null for any other scheme (javascript: and the like).
 */
export function buttonLink(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  if (/^\{\{\s*[\w.]+\s*\}\}$/.test(raw)) return raw
  if (/^(https?:\/\/|mailto:|tel:)/i.test(raw)) return raw
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return null
  return `https://${raw}`
}

/** The button's HTML. `link` must already be checked with buttonLink(). */
export function buttonHtml({ text, link, colour, position }) {
  const label = escapeHtml(String(text || '').trim() || 'Button text')
  // '&' stays as is in the link: the click tracker keeps the attribute's text
  // and would redirect to a broken "&amp;" address.
  const url = String(link || '#').replace(/"/g, '%22').replace(/</g, '%3C').replace(/>/g, '%3E')
  const align = BUTTON_POSITIONS.includes(position) ? position : 'center'
  return (
    `<table role="presentation" align="${align}" cellspacing="0" cellpadding="0" border="0" style="margin:16px ${align === 'center' ? 'auto' : '0'};">` +
    `<tr><td align="center" bgcolor="${colour}" style="border-radius:6px;background:${colour};">` +
    `<a href="${url}" target="_blank" style="display:inline-block;padding:12px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;line-height:1.2;color:#ffffff;text-decoration:none;border-radius:6px;">${label}</a>` +
    `</td></tr></table>`
  )
}
