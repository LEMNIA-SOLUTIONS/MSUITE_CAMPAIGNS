// Pieces of our pages inside CRM's own record page (see crmRecords.js): a dialog opened from its
// header, or what a tab or side panel section of ours shows. All are drawn by the one Vue app of
// the added pages (App.vue), so they share its dialogs and messages.
import { markRaw, shallowReactive } from 'vue'

export const parts = shallowReactive([])
let nextId = 0

/** Shows `component` in `el`, or, without one, as a dialog of its own. Returns what removes it. */
export function addPart({ component, props, el = null }) {
  const part = { id: nextId++, component: markRaw(component), props, el }
  parts.push(part)
  return () => {
    const at = parts.indexOf(part)
    if (at !== -1) parts.splice(at, 1)
  }
}

let closeDialog = null

/** Opens a dialog of ours; it takes the place of the one opened before. */
export function openPart(component, props) {
  closeDialog?.()
  closeDialog = addPart({ component, props })
}

/** Removes the open dialog, such as when its record is left. */
export function closePart() {
  closeDialog?.()
  closeDialog = null
}

/**
 * `component` as a component of CRM's own Vue, for a script's tab or panel section. `h` is CRM's:
 * the two apps have their own copy of Vue, so CRM only draws an empty box, which is filled here.
 * CRM draws the box again when what `getProps` reads from its record changes; that passes the new props on.
 */
export function crmComponent(h, component, getProps) {
  return {
    name: 'MsuitePart',
    setup() {
      let remove = null
      const props = shallowReactive({})
      return () => {
        const latest = getProps()
        return h('div', {
          class: 'flex min-h-0 flex-1 flex-col',
          'data-msuite-part': '',
          onVnodeMounted: (vnode) => {
            Object.assign(props, latest)
            remove = addPart({ component, props, el: vnode.el })
          },
          onVnodeUpdated: () => Object.assign(props, latest),
          onVnodeBeforeUnmount: () => remove?.(),
        })
      }
    },
  }
}
