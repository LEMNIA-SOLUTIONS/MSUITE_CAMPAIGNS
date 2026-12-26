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

export const TEXT_COLOURS = [
  { label: 'White', value: '#ffffff' },
  { label: 'Black', value: '#111827' },
]

export const BUTTON_POSITIONS = ['left', 'center', 'right']

/** '#rrggbb' from '#rgb', '#rrggbb' or the same without '#'; null for anything else. */
export function normalizeColour(value) {
  const raw = String(value || '').trim().replace(/^#/, '').toLowerCase()
  if (/^[0-9a-f]{3}$/.test(raw)) return `#${raw.replace(/./g, (c) => c + c)}`
  if (/^[0-9a-f]{6}$/.test(raw)) return `#${raw}`
  return null
}

/** White or near-black text, whichever reads better on `background`. */
export function textColourFor(background) {
  const hex = normalizeColour(background) || BUTTON_COLOURS[0].value
  const channel = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  const luminance = 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
  // Contrast with white is 1.05 / (L + 0.05); with #111827 (L≈0.012) it is (L + 0.05) / 0.062
  return 1.05 / (luminance + 0.05) >= (luminance + 0.05) / 0.062 ? '#ffffff' : '#111827'
}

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

// `align` is for Outlook. Elsewhere it would let the text below flow beside the button, so the
// style turns that off and the margins place it.
const MARGINS = { left: '16px 0', center: '16px auto', right: '16px 0 16px auto' }

/**
 * The button's HTML. `link` must already be checked with buttonLink().
 * `textColour` left empty picks white or black, whichever reads better.
 */
export function buttonHtml({ text, link, colour, textColour, position }) {
  const label = escapeHtml(String(text || '').trim() || 'Button text')
  // '&' stays as is in the link: the click tracker keeps the attribute's text
  // and would redirect to a broken "&amp;" address.
  const url = String(link || '#').replace(/"/g, '%22').replace(/</g, '%3C').replace(/>/g, '%3E')
  const align = BUTTON_POSITIONS.includes(position) ? position : 'center'
  // Only a hex colour reaches the HTML: any colour can be picked, nothing else
  colour = normalizeColour(colour) || BUTTON_COLOURS[0].value
  textColour = normalizeColour(textColour) || textColourFor(colour)
  return (
    `<table role="presentation" align="${align}" cellspacing="0" cellpadding="0" border="0" style="float:none;margin:${MARGINS[align]};">` +
    `<tr><td align="center" bgcolor="${colour}" style="border-radius:6px;background:${colour};">` +
    `<a href="${url}" target="_blank" style="display:inline-block;padding:12px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;line-height:1.2;color:${textColour};text-decoration:none;border-radius:6px;">${label}</a>` +
    `</td></tr></table>`
  )
}

/** Whether a table is a button from buttonHtml(): one coloured cell with only a link in it. */
export function isButtonTable(table) {
  const cells = table.querySelectorAll('td, th')
  const link = cells[0]?.firstElementChild
  return (
    cells.length === 1 &&
    !table.querySelector('table, img') &&
    Boolean(normalizeColour(cells[0].getAttribute('bgcolor'))) &&
    link?.nodeName === 'A' &&
    cells[0].children.length === 1 &&
    table.textContent.trim() === link.textContent.trim()
  )
}

/** What buttonHtml() made a button from, to change it. */
export function readButton(table) {
  const link = table.querySelector('a')
  const colour = normalizeColour(table.querySelector('td, th').getAttribute('bgcolor'))
  const textColour = hexColour(link.style.color)
  return {
    text: link.textContent.trim(),
    link: link.getAttribute('href') || '',
    colour,
    // '' is Auto
    textColour: textColour === textColourFor(colour) ? '' : textColour || '',
    position: BUTTON_POSITIONS.includes(table.getAttribute('align')) ? table.getAttribute('align') : 'center',
  }
}

// The browser gives a colour as rgb(1, 2, 3)
function hexColour(value) {
  const parts = String(value || '').match(/^rgb\((\d+), (\d+), (\d+)\)$/)
  return parts ? `#${parts.slice(1).map((n) => Number(n).toString(16).padStart(2, '0')).join('')}` : normalizeColour(value)
}
