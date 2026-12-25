// HTML code that was pasted or written where text belongs, and what a template's
// logic comes to in the preview.

const TAG = /<(?:!doctype|\/?(?:html|head|body|style|p|div|span|table|tbody|tr|td|th|h[1-6]|ul|ol|li|a|img|br|strong|em|b|i|center|section))\b[^>]*>/gi

/** Whether text is HTML code, not writing that happens to name a tag. */
export function looksLikeHtml(text) {
  const tags = (text || '').match(TAG) || []
  return tags.length > 1 && /^\s*(<|\{[%{#])/.test(text)
}

const BLOCK = new Set(['P', 'DIV', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'])

/** The code inside rich text that holds HTML written as characters ("&lt;p&gt;"), or '' when it holds none. */
export function codeFromRichText(html) {
  if (!/&lt;/.test(html || '')) return ''
  // DOMParser runs no scripts and loads nothing
  const { body } = new DOMParser().parseFromString(html, 'text/html')
  // real pictures or tables beside it would be lost
  if (body.querySelector('img, table')) return ''
  for (const br of body.querySelectorAll('br')) br.replaceWith('\n')
  for (const el of body.querySelectorAll('*')) if (BLOCK.has(el.tagName)) el.append('\n')
  const text = body.textContent.replace(/\u00a0/g, ' ').trim()
  return looksLikeHtml(text) ? text : ''
}

const IF = /\{%-?\s*if\b[\s\S]*?%\}((?:(?!\{%-?\s*(?:if|endif)\b)[\s\S])*)\{%-?\s*endif\s*-?%\}/g
const FOR = /\{%-?\s*for\b[\s\S]*?%\}((?:(?!\{%-?\s*(?:for|endfor)\b)[\s\S])*)\{%-?\s*endfor\s*-?%\}/g

/**
 * A template as one reader sees it: the first branch of each condition, one round of
 * each loop, and `valueOf(name)` for each variable, else its name in brackets.
 */
export function previewTemplate(text, valueOf) {
  let out = (text || '').replace(/\{#[\s\S]*?#\}/g, '')
  // the innermost first, until none is left
  for (const [pattern, keep] of [[IF, (inner) => inner.split(/\{%-?\s*(?:else|elif)\b/)[0]], [FOR, (inner) => inner.split(/\{%-?\s*else\b/)[0]]]) {
    for (let before = ''; before !== out; ) {
      before = out
      out = out.replace(pattern, (_, inner) => keep(inner))
    }
  }
  return out.replace(/\{%[\s\S]*?%\}/g, '').replace(/\{\{-?\s*([\s\S]*?)\s*-?\}\}/g, (whole, expression) => {
    const name = expression.match(/^[A-Za-z_][\w.]*/)?.[0]
    if (!name) return whole
    return valueOf(name) || expression.match(/\bor\s+(["'])(.*?)\1/)?.[2] || `[${name}]`
  })
}

/** Names such as "q.person": a broadcast has only plain fields, and fails on these. */
export function dottedVariables(...texts) {
  const text = texts.join(' ')
  // names the template itself makes
  const own = new Set(['loop', ...[...text.matchAll(/\{%-?\s*(?:for|set)\s+(\w+)/g)].map((m) => m[1])])
  const found = new Set()
  for (const [, code] of text.matchAll(/\{[{%]([\s\S]*?)[%}]\}/g)) {
    for (const [name, base] of code.replace(/(["']).*?\1/g, '').matchAll(/\b([A-Za-z_]\w*)(?:\.\w+)+/g)) if (!own.has(base)) found.add(name)
  }
  return [...found]
}
