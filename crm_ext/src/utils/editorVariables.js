// The DocType that fills a WhatsApp template's variables, and the field of each one,
// as fields inside MSuite's own editor: "For DocType" below the message,
// and beside each variable's sample a field, or fixed text that is the same for everyone. The editor is another Vue app, so these
// are plain elements added next to its own, put back when it draws a part again.
import { makeCombobox } from '@/utils/frameCombobox.js'
import { SOURCES, loadDocTypes, loadFields, withCurrent } from '@/utils/templateVariables.js'

const MARK = 'data-msuite-crm-field'
const FIXED = '__fixed_text__'

/**
 * @param {Document} page The editor's document.
 * @param {() => void} onChange Called when a person changes a choice.
 * @returns {{ value: { doctype: string, sources: Record<string, string>, fixed: Record<string, string> }, set: Function, stop: Function }}
 */
export function addVariableFields(page, onChange) {
  const value = { doctype: '', sources: {}, fixed: {} }
  let fields = []
  let failed = false

  // the editor's styles apply only to elements with its own data-v-… attribute
  const scopes = page.querySelector('.editor-fields-grid')?.getAttributeNames().filter((name) => name.startsWith('data-v-')) || []
  const styled = (element) => {
    scopes.forEach((name) => element.setAttribute(name, ''))
    return element
  }

  const docTypeField = page.createElement('div')
  docTypeField.className = 'form-group'
  docTypeField.setAttribute(MARK, 'doctype')
  const label = page.createElement('label')
  label.className = 'form-label'
  label.htmlFor = 'msuite-for-doctype'
  label.textContent = __('For DocType')
  const docType = makeCombobox(page, {
    id: 'msuite-for-doctype',
    placeholder: __('Search all DocTypes'),
    onPick(doctype) {
      // the fields belonged to the other DocType
      Object.assign(value, { doctype, sources: {} })
      onChange()
      load()
    },
  })
  const none = { options: [{ label: __('None'), value: '' }] }
  const crm = { label: __('CRM, also for broadcasts'), options: SOURCES.map((o) => ({ label: __(o.label), value: o.value })) }
  docType.setGroups([none, crm])
  // without the full list the CRM ones can still be chosen
  loadDocTypes()
    .then((all) => docType.setGroups([none, crm, { label: __('All DocTypes'), options: all.filter((o) => !SOURCES.some((s) => s.value === o.value)) }]))
    .catch(() => {})
  const hint = page.createElement('p')
  hint.className = 'form-hint'
  docTypeField.append(label, docType.el, hint)
  ;[docTypeField, label, docType.input, hint].forEach(styled)

  function makeSelect() {
    const select = page.createElement('select')
    select.className = 'form-control'
    return styled(select)
  }

  function fill(select, options, current) {
    const key = JSON.stringify([options, current])
    if (select.dataset.key === key) return
    select.dataset.key = key
    select.replaceChildren(...options.map((o) => new page.defaultView.Option(o.label, o.value)))
    select.value = current
  }

  async function load() {
    const { doctype } = value
    fields = []
    failed = false
    draw()
    if (!doctype) return
    try {
      const found = await loadFields(doctype)
      if (doctype !== value.doctype) return
      fields = found
    } catch {
      if (doctype !== value.doctype) return
      failed = true
    }
    draw()
  }

  function hintText() {
    if (failed) return __('Could not load its fields. Choose it again.')
    if (value.doctype && !SOURCES.some((o) => o.value === value.doctype)) {
      return __('Works for automations on this DocType. A broadcast can fill variables only from Lead, Deal, Contact or Organization.')
    }
    return __('Choose a record to fill the variables from. Then pick a field for each variable, or type fixed text.')
  }

  function draw() {
    // below the message; an Authentication template has none, so no variables
    const message = page.querySelector('.editor-page textarea.form-textarea')?.closest('.form-group')
    if (message && message.nextElementSibling !== docTypeField) message.after(docTypeField)
    const text = hintText()
    if (hint.textContent !== text) hint.textContent = text

    for (const row of page.querySelectorAll('.variable-samples-section .form-group > div')) {
      const name = row.firstElementChild?.textContent.match(/\{\{\s*([^{}\s]+)\s*\}\}/)?.[1]
      if (!name) continue
      let select = row.querySelector(`[${MARK}="source"]`)
      if (!select) {
        select = makeSelect()
        select.setAttribute(MARK, 'source')
        select.addEventListener('change', () => choose(select.dataset.name, select.value, row))
        row.append(select)
      }
      select.dataset.name = name
      select.setAttribute('aria-label', __('Field for {0}', [`{{${name}}}`]))
      // a variable named after a field is filled from it, as when the template is sent
      const own = fields.some((f) => f.value === name) ? name : ''
      const isFixed = name in value.fixed
      const current = isFixed ? FIXED : value.sources[name] ?? own
      const first = { label: value.doctype ? __('Choose a field') : __('Choose how to fill it'), value: '' }
      const fixed = { label: __('Fixed text'), value: FIXED }
      fill(select, [first, fixed, ...(value.doctype ? withCurrent(fields, isFixed ? '' : current) : [])], current)
      drawText(row, name, isFixed)
    }
  }

  function choose(name, choice, row) {
    const { [name]: _, ...sources } = value.sources
    const { [name]: text = '', ...fixed } = value.fixed
    if (choice === FIXED) Object.assign(value, { sources, fixed: { ...fixed, [name]: text } })
    else Object.assign(value, { sources: { ...sources, [name]: choice }, fixed })
    onChange()
    draw()
    if (choice === FIXED) row.querySelector(`[${MARK}="text"]`)?.focus()
  }

  // the text itself, beside the list while that says "Fixed text"
  function drawText(row, name, isFixed) {
    let text = row.querySelector(`[${MARK}="text"]`)
    if (!isFixed) return text?.remove()
    if (!text) {
      text = styled(page.createElement('input'))
      Object.assign(text, { type: 'text', className: 'form-control', placeholder: __('Text for everyone') })
      text.setAttribute(MARK, 'text')
      text.addEventListener('input', () => {
        value.fixed = { ...value.fixed, [text.dataset.name]: text.value }
        onChange()
      })
      text.addEventListener('blur', () => copyToSample(row, text.value))
      row.append(text)
    }
    text.dataset.name = name
    text.setAttribute('aria-label', __('Fixed text for {0}', [`{{${name}}}`]))
    if (text.value !== value.fixed[name]) text.value = value.fixed[name]
  }

  // Meta needs a sample too, and a comma in one would split it in two
  function copyToSample(row, text) {
    const sample = row.querySelector(`input:not([${MARK}])`)
    if (!sample || sample.value.trim() || !text.trim()) return
    sample.value = text.trim().replace(/\s*,\s*/g, (comma) => (/\s/.test(comma) ? ' ' : ''))
    sample.dispatchEvent(new page.defaultView.Event('input', { bubbles: true }))
  }

  // the editor draws a row for each variable as the message is typed
  let queued = false
  const observer = new page.defaultView.MutationObserver(() => {
    if (queued) return
    queued = true
    page.defaultView.requestAnimationFrame(() => {
      queued = false
      draw()
    })
  })
  observer.observe(page.querySelector('.editor-page'), { childList: true, subtree: true })
  draw()

  return {
    value,
    set(doctype, sources, fixed) {
      Object.assign(value, { doctype, sources, fixed })
      docType.setValue(doctype)
      load()
    },
    stop: () => observer.disconnect(),
  }
}
