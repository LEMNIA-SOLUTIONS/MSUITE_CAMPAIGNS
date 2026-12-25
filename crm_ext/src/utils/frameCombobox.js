// A searchable list for a page of another app, built from plain elements: every
// option shows when it opens, and typing narrows them. For lists too long for a select.

/**
 * @param {Document} page
 * @param {{ id: string, placeholder: string, onPick: (value: string) => void }} config
 * @returns {{ el: HTMLElement, input: HTMLInputElement, setGroups: Function, setValue: Function }}
 */
export function makeCombobox(page, { id, placeholder, onPick }) {
  let groups = [] // [{ label, options: [{ label, value }] }]
  let value = ''
  let shown = [] // the options in the list now
  let active = -1

  const el = page.createElement('div')
  el.style.position = 'relative'
  const input = page.createElement('input')
  Object.assign(input, { id, type: 'text', placeholder, autocomplete: 'off', spellcheck: false, className: 'form-control' })
  const list = page.createElement('div')
  list.id = `${id}-list`
  list.setAttribute('role', 'listbox')
  list.className = 'msuite-combobox-list'
  list.hidden = true
  for (const [name, text] of Object.entries({ role: 'combobox', 'aria-expanded': 'false', 'aria-controls': list.id, 'aria-autocomplete': 'list' })) input.setAttribute(name, text)
  el.append(input, list)

  const labelOf = (wanted) => groups.flatMap((g) => g.options).find((o) => o.value === wanted)?.label ?? wanted

  function draw(search = '') {
    const words = search.trim().toLowerCase()
    shown = []
    const parts = []
    for (const group of groups) {
      const options = group.options.filter((o) => !words || `${o.label} ${o.value}`.toLowerCase().includes(words))
      if (!options.length) continue
      if (group.label) {
        const heading = page.createElement('div')
        heading.className = 'msuite-combobox-group'
        heading.textContent = group.label
        parts.push(heading)
      }
      for (const option of options) {
        const row = page.createElement('div')
        row.id = `${id}-${shown.length}`
        row.setAttribute('role', 'option')
        row.setAttribute('aria-selected', String(option.value === value))
        row.dataset.index = shown.length
        row.textContent = option.label
        shown.push({ ...option, row })
        parts.push(row)
      }
    }
    if (!shown.length) {
      const none = page.createElement('div')
      none.className = 'msuite-combobox-group'
      none.textContent = __('Nothing matches')
      parts.push(none)
    }
    list.replaceChildren(...parts)
    move(words ? 0 : shown.findIndex((o) => o.value === value))
  }

  function move(index) {
    shown[active]?.row.classList.remove('is-active')
    active = shown.length ? Math.min(Math.max(index, 0), shown.length - 1) : -1
    const row = shown[active]?.row
    row?.classList.add('is-active')
    row?.scrollIntoView({ block: 'nearest' })
    if (row) input.setAttribute('aria-activedescendant', row.id)
    else input.removeAttribute('aria-activedescendant')
  }

  function open() {
    if (!list.hidden) return
    list.hidden = false
    input.setAttribute('aria-expanded', 'true')
    draw()
    input.select()
  }

  function close() {
    list.hidden = true
    active = -1
    input.setAttribute('aria-expanded', 'false')
    input.removeAttribute('aria-activedescendant')
    // text that was not picked is no choice
    input.value = value ? labelOf(value) : ''
  }

  function pick(option) {
    const changed = option.value !== value
    value = option.value
    close()
    if (changed) onPick(value)
  }

  // what is typed here is a search, not a change to the template
  input.addEventListener('input', (event) => {
    event.stopPropagation()
    open()
    draw(input.value)
  })
  input.addEventListener('click', open)
  input.addEventListener('blur', close)
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (list.hidden) open()
      else move(active + (event.key === 'ArrowDown' ? 1 : -1))
    } else if (event.key === 'Enter' && !list.hidden) {
      event.preventDefault()
      if (shown[active]) pick(shown[active])
    } else if (event.key === 'Escape' && !list.hidden) {
      event.stopPropagation()
      close()
    }
  })
  // before the blur, which closes the list
  list.addEventListener('mousedown', (event) => {
    event.preventDefault()
    const option = shown[event.target.closest('[role="option"]')?.dataset.index]
    if (option) pick(option)
  })

  return {
    el,
    input,
    setGroups(next) {
      groups = next
      if (list.hidden) close()
      else draw(input.value)
    },
    setValue(next) {
      value = next
      close()
    },
  }
}
