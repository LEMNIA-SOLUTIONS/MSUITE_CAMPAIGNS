// WhatsApp's text styles: *bold*, _italic_, ~struck~ and ```code```. A mark inside a word or a link is text.
// The chat of msuite_whatsapp follows the same rules (styledParts in its chat.js).
const TEXT_STYLE = /```([^]+?)```|(?<![\p{L}\p{N}*_~/])([*_~])(?!\s)((?:(?!\2)[^\n])+)(?<!\s)\2(?![\p{L}\p{N}])/gu
const STYLE_TAGS = { '*': 'strong', _: 'em', '~': 's' }

/** Split a text by its styles: `{ text }`, or `{ tag, parts }` for a styled part. */
export function styledParts(text) {
  const parts = []
  let end = 0
  for (const match of text.matchAll(TEXT_STYLE)) {
    const [whole, code, mark, inner] = match
    if (match.index > end) parts.push({ text: text.slice(end, match.index) })
    parts.push(code ? { tag: 'code', parts: [{ text: code }] } : { tag: STYLE_TAGS[mark], parts: styledParts(inner) })
    end = match.index + whole.length
  }
  if (end < text.length) parts.push({ text: text.slice(end) })
  return parts
}
