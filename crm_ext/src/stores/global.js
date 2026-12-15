// `$dialog`, as Frappe CRM's own: an imperative dialog with a title, a message
// (or html) and buttons, drawn by <MsuiteDialogs> at the app root. `onClose`
// runs whenever it closes, by a button, Esc or a click outside.
import { Dialog } from 'frappe-ui'
import { defineComponent, h, reactive } from 'vue'

const dialogs = reactive([])

export function createDialog(options) {
  const dialog = reactive({ ...options, show: false })
  dialogs.push(dialog)
  setTimeout(() => (dialog.show = true), 0)
}

export const MsuiteDialogs = defineComponent({
  name: 'MsuiteDialogs',
  setup() {
    return () =>
      dialogs.map((dialog, idx) =>
        h(
          Dialog,
          {
            key: idx,
            title: dialog.title,
            size: dialog.size,
            actions: dialog.actions,
            open: dialog.show,
            'onUpdate:open': (value) => {
              dialog.show = value
              if (!value) dialog.onClose?.()
            },
          },
          {
            default: () => [
              dialog.message && h('p', { class: 'text-p-base text-ink-gray-7' }, dialog.message),
              dialog.html && h('div', { innerHTML: dialog.html }),
            ],
          },
        ),
      )
  },
})

export function globalStore() {
  return { $dialog: createDialog }
}
