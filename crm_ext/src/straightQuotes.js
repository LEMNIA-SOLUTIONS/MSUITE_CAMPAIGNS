// CRM's text editor (TipTap, with typographic quotes) turns ' and " into curly
// quotes as they are typed. Inside a template tag that breaks it:
// {{ first_name or 'there' }} is no longer Jinja. The server straightens them
// when an Email Template is saved; this keeps them straight while typing, so
// what is shown is what is saved. Text outside {{ }} and {% %} is left as typed.

// A tag, or one still being typed (no closing yet), within one run of text
const TAG = /\{\{[\s\S]*?(?:\}\}|$)|\{%[\s\S]*?(?:%\}|$)/g
const STRAIGHT = { '‘': "'", '’': "'", '“': '"', '”': '"' }

export function startStraightQuotes() {
  const hooked = new WeakSet()
  const hook = (el) => {
    // TipTap puts its editor on the element it renders into
    const editor = el.editor
    if (!editor || hooked.has(editor)) return
    hooked.add(editor)
    editor.on('update', () => straighten(editor))
  }
  const scan = () => document.querySelectorAll('.ProseMirror').forEach(hook)
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true })
  scan()
}

function straighten(editor) {
  const { state } = editor.view
  const fixes = []
  state.doc.descendants((node, pos) => {
    if (!node.isText) return
    for (const match of node.text.matchAll(TAG)) {
      for (let i = 0; i < match[0].length; i++) {
        const straight = STRAIGHT[match[0][i]]
        if (straight) fixes.push([pos + match.index + i, straight])
      }
    }
  })
  if (!fixes.length) return
  const tr = state.tr
  // one character for one: positions stay valid, the cursor stays put
  for (const [at, straight] of fixes) tr.insertText(straight, at, at + 1)
  tr.setMeta('addToHistory', false)
  editor.view.dispatch(tr)
}
