// Adds two tools to CRM's own email template editor (Settings > Templates, New
// and Edit), without changing CRM:
//
// - a character counter under Subject, with typing stopped at 140, the length
//   Email Template's subject column holds;
// - "Insert Button", a call-to-action button from a text and a link.
//
// CRM draws the editor in its Settings dialog. A MutationObserver finds it by its
// "Content Type" and "Subject" labels whenever it appears.
import TemplateButtonTool from './components/TemplateButtonTool.vue'
import { Button, ErrorMessage, FormControl } from 'frappe-ui'
import { createApp } from 'vue'

export const SUBJECT_MAX_LENGTH = 140
const SUBJECT_WARN_AT = 120

const tr = (text, args) => (window.__ ? window.__(text, args) : text.replace(/\{(\d+)\}/g, (_, i) => args?.[i]))
const enhancedSubjects = new WeakSet()
const tools = new Map() // editor element -> { el, app }

export function startTemplateTools() {
  let queued = false
  const observer = new MutationObserver(() => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      scan()
    })
  })
  observer.observe(document.body, { childList: true, subtree: true })
  scan()
}

// CRM's labels may be translated: match the English text or its translation.
function startsWithLabel(label, text) {
  const own = label.textContent.trim()
  return own.startsWith(text) || own.startsWith(tr(text))
}

function labelStartingWith(root, text) {
  return [...root.querySelectorAll('label')].find((l) => startsWithLabel(l, text))
}

// CRM's template editors: the element holding both a "Content Type" and a "Subject" label.
function findEditors() {
  const editors = []
  for (const label of document.querySelectorAll('label')) {
    if (!startsWithLabel(label, 'Content Type')) continue
    // MSuite's own template page has these tools built in
    if (label.closest('[data-msuite-pages]')) continue
    let el = label.parentElement
    while (el && !labelStartingWith(el, 'Subject')) el = el.parentElement
    if (el) editors.push({ root: el, contentTypeLabel: label })
  }
  return editors
}

function scan() {
  for (const [root, tool] of tools) {
    if (!root.isConnected || !tool.el.isConnected) {
      tool.app.unmount()
      tools.delete(root)
    }
  }
  for (const editor of findEditors()) {
    addSubjectCounter(editor.root)
    addButtonTool(editor)
  }
}

function addSubjectCounter(root) {
  const label = labelStartingWith(root, 'Subject')
  const input = label && document.getElementById(label.htmlFor)
  if (!input || input.tagName !== 'INPUT' || enhancedSubjects.has(input)) return
  enhancedSubjects.add(input)
  input.maxLength = SUBJECT_MAX_LENGTH

  const counter = document.createElement('p')
  counter.setAttribute('data-msuite-subject-counter', '')
  counter.className = 'mt-1 text-right text-sm'
  const update = () => {
    const length = input.value.length
    counter.textContent =
      length > SUBJECT_MAX_LENGTH
        ? tr('{0} / {1}: shorten the subject to {1} characters to save.', [length, SUBJECT_MAX_LENGTH])
        : `${length} / ${SUBJECT_MAX_LENGTH}`
    counter.classList.toggle('text-ink-gray-5', length < SUBJECT_WARN_AT)
    counter.classList.toggle('text-ink-amber-7', length >= SUBJECT_WARN_AT && length <= SUBJECT_MAX_LENGTH)
    counter.classList.toggle('text-ink-red-5', length > SUBJECT_MAX_LENGTH)
  }
  input.addEventListener('input', update)
  // CRM sets the value of an existing template after this runs.
  setTimeout(update, 0)
  setTimeout(update, 300)
  input.closest('div.relative')?.after(counter)
  update()
}

function addButtonTool({ root, contentTypeLabel }) {
  if (tools.has(root)) return
  // The Content block follows the Content Type block.
  const contentBlock = contentTypeLabel.closest('.border-t')?.nextElementSibling
  if (!contentBlock) return

  const el = document.createElement('div')
  el.setAttribute('data-msuite-template-tools', '')
  contentBlock.before(el)
  const app = createApp(TemplateButtonTool, { editor: editorApi(root, contentTypeLabel, contentBlock) })
  app.component('Button', Button)
  app.component('FormControl', FormControl)
  app.component('ErrorMessage', ErrorMessage)
  app.config.globalProperties.__ = tr
  app.mount(el)
  tools.set(root, { el, app })
  rememberCaret(root)
}

// The HTML textarea loses its caret when the tool takes focus: keep it.
const carets = new WeakMap()
function rememberCaret(root) {
  root.addEventListener(
    'focusout',
    (event) => {
      if (event.target.tagName === 'TEXTAREA') {
        carets.set(event.target, [event.target.selectionStart, event.target.selectionEnd])
      }
    },
    true,
  )
}

function editorApi(root, contentTypeLabel, contentBlock) {
  const richEditor = () => contentBlock.querySelector('.ProseMirror')?.editor
  const textarea = () => contentBlock.querySelector('textarea')

  return {
    isRichText: () => Boolean(contentBlock.querySelector('.ProseMirror')),
    async insert(html) {
      const rich = richEditor()
      if (rich) {
        // Rich text drops a button's table and styles: move the template to HTML,
        // keeping what was written.
        const written = rich.isEmpty ? '' : rich.getHTML()
        await switchToHtml(contentTypeLabel)
        const area = await waitFor(textarea)
        const base = written || area.value
        setTextarea(area, `${base}${base ? '\n' : ''}${html}`)
        return
      }
      const area = textarea()
      if (!area) throw new Error(tr('Could not find the template content.'))
      const [start, end] = carets.get(area) || [area.value.length, area.value.length]
      setTextarea(area, area.value.slice(0, start) + html + area.value.slice(end))
      area.focus()
      area.setSelectionRange(start + html.length, start + html.length)
    },
  }
}

// CRM's textarea is bound with v-model, which listens for "input".
function setTextarea(area, value) {
  area.value = value
  area.dispatchEvent(new Event('input', { bubbles: true }))
}

// Picks "HTML" in CRM's Content Type select (reka-ui), the way a keyboard user would.
async function switchToHtml(contentTypeLabel) {
  const trigger = document.getElementById(contentTypeLabel.htmlFor)
  if (!trigger) throw new Error(tr('Could not change the content type to HTML.'))
  trigger.dispatchEvent(
    new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse', pointerId: 1 }),
  )
  const option = await waitFor(() =>
    [...document.querySelectorAll('[role="option"]')].find((o) => o.textContent.trim() === 'HTML'),
  )
  option.focus()
  option.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true }))
}

function waitFor(get, timeout = 3000) {
  return new Promise((resolve, reject) => {
    const started = Date.now()
    ;(function poll() {
      const value = get()
      if (value) return resolve(value)
      if (Date.now() - started > timeout) return reject(new Error(tr('Could not change the content type to HTML.')))
      setTimeout(poll, 50)
    })()
  })
}
