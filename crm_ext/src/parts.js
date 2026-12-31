// Pieces of our pages inside CRM's own record page (see crmRecords.js): what a tab or side panel
// section of ours shows. All are drawn by the one Vue app of the added pages (App.vue), so they
// share its dialogs and messages.
import { markRaw, shallowReactive, shallowRef } from 'vue'

export const parts = shallowReactive([])
let nextId = 0

// where the form in CRM's page puts its buttons: a box in CRM's own header
export const headerBox = shallowRef(null)

function addPart({ component, props, el }) {
  const part = shallowReactive({ id: nextId++, component: markRaw(component), props, el })
  parts.push(part)
  return part
}

function removePart(part) {
  const at = parts.indexOf(part)
  if (at !== -1) parts.splice(at, 1)
}

// forms that stay, with what was typed, while another tab of their record shows
const kept = new Set()

/** Removes the kept forms, once their record is left. */
export function dropKept() {
  kept.forEach(removePart)
  kept.clear()
}

/**
 * `component` as a component of CRM's own Vue, for a script's tab or panel section. `h` is CRM's:
 * the two apps have their own copy of Vue, so CRM only draws an empty box, which is filled here.
 * CRM draws the box again when what `getProps` reads from its record changes; that passes the new props on.
 * With `keep` it keeps its state when CRM takes the box away for another tab.
 */
export function crmComponent(h, component, getProps, { keep = false } = {}) {
  const props = shallowReactive({})
  let part = null
  return {
    name: 'MsuitePart',
    setup() {
      return () => {
        const latest = getProps()
        return h('div', {
          class: 'flex min-h-0 flex-1 flex-col',
          'data-msuite-part': '',
          onVnodeMounted: (vnode) => {
            Object.assign(props, latest)
            if (part && parts.includes(part)) part.el = vnode.el
            else part = addPart({ component, props, el: vnode.el })
            if (keep) kept.add(part)
          },
          onVnodeUpdated: () => Object.assign(props, latest),
          onVnodeBeforeUnmount: () => {
            if (keep && parts.includes(part)) part.el = document.createElement('div')
            else removePart(part)
          },
        })
      }
    },
  }
}

/** A component of CRM's header that holds the buttons of our form; `onReload` gets CRM's own reload. */
export function crmHeaderBox(h, onReload) {
  return {
    name: 'MsuiteHeader',
    emits: ['reload'],
    setup(_, { emit }) {
      onReload(() => emit('reload'))
      return () =>
        h('div', {
          class: 'flex flex-wrap items-center gap-2',
          onVnodeMounted: (vnode) => (headerBox.value = vnode.el),
          onVnodeBeforeUnmount: (vnode) => headerBox.value === vnode.el && (headerBox.value = null),
        })
    },
  }
}
