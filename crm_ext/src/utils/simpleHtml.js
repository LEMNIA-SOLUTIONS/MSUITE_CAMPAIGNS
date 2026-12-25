// Which HTML the visual email editor may open. The editor writes it straight into
// the page, so anything that could run code, or that the editor would break (a full
// document, styles, template logic), stays in the HTML view and its sandboxed preview.
const TAGS = new Set(
  ('A B BLOCKQUOTE BR CODE COL COLGROUP DIV EM FONT H1 H2 H3 H4 H5 H6 HR I IMG LI OL P PRE S SMALL SPAN STRIKE ' +
    'STRONG SUB SUP TABLE TBODY TD TFOOT TH THEAD TR U UL').split(' '),
)
const URL_ATTRIBUTES = new Set(['href', 'src', 'background'])
const UNSAFE_ATTRIBUTES = /^(on|srcdoc|srcset|formaction|xlink|id$|name$)/i

function isSafeUrl(value) {
  // browsers ignore spaces and control characters inside a scheme
  const url = value.replace(/[\u0000-\u0020]/g, '')
  const scheme = url.match(/^([a-z][a-z0-9+.-]*):/i)?.[1]
  return !scheme || ['http', 'https', 'mailto', 'tel', 'cid'].includes(scheme.toLowerCase())
}

export function isSimpleHtml(html) {
  if (!html) return true
  if (/<!|<\/?(html|head|body)\b|\{%|\{#/i.test(html)) return false
  // DOMParser runs no scripts and loads nothing
  const { head, body } = new DOMParser().parseFromString(html, 'text/html')
  if (head.childNodes.length) return false
  return [...body.querySelectorAll('*')].every(
    (el) =>
      TAGS.has(el.tagName) &&
      [...el.attributes].every(
        ({ name, value }) => !UNSAFE_ATTRIBUTES.test(name) && (!URL_ATTRIBUTES.has(name) || isSafeUrl(value)),
      ),
  )
}

/** Whether HTML shows nothing: no text, and nothing like a picture or button. */
export function isEmptyHtml(html) {
  return !(html || '').replace(/<[^>]*>|&nbsp;/g, '').trim() && !/<(img|table|hr)\b/i.test(html || '')
}
