// Deletes the selected records of a list, after a question. What cannot go is told with its
// reason; records kept only because others point at them get an offer to unlink them first.
// Used by the lists here and by CRM's own lists (see crmLists.js), each with its own dialogs.
import { call } from 'frappe-ui'

/**
 * @param section one of SECTIONS, with a deleteMethod
 * @param names the records' names
 * @param titleOf (name) => what people call the record
 * @param dialog, toast of the page that asks
 * @param onStart called when the delete begins
 * @param onDone called with the names that are still there
 */
export function askToDelete({ section, names, titleOf, dialog, toast, onStart, onDone }) {
  const what = __(section.label).toLowerCase()

  function ask({ title, message, label, onConfirm }) {
    dialog({
      title,
      message,
      size: 'sm',
      actions: [
        { label: __('Keep them'), onClick: ({ close }) => close() },
        {
          label,
          variant: 'solid',
          theme: 'red',
          onClick: ({ close }) => {
            close()
            onConfirm()
          },
        },
      ],
    })
  }

  async function remove(targets, unlink) {
    onStart?.()
    let left = targets
    try {
      const res = await call(section.deleteMethod, {
        names: JSON.stringify(targets),
        ...(unlink ? { unlink: 1 } : {}),
      })
      const deleted = Array.isArray(res?.deleted) ? res.deleted.length : Number(res?.deleted || 0)
      const failed = res?.failed || []
      left = failed.map((f) => f.name)
      // linked ones get their own question instead of an error
      const linked = !unlink && section.unlinkNote ? failed.filter((f) => f.linked) : []
      const others = failed.filter((f) => !linked.includes(f))
      if (deleted) toast.success(__('Deleted {0}', [deleted]))
      if (others.length) {
        const lines = others.slice(0, 3).map((f) => `${titleOf(f.name) || f.name}: ${f.reason}`)
        if (others.length > 3) lines.push(__('and {0} more', [others.length - 3]))
        toast.error(__('Not deleted: {0}', [lines.join('; ')]))
      }
      if (linked.length) offerUnlink(linked.map((f) => f.name))
    } catch (err) {
      toast.error(err.messages?.[0] || __('Could not delete'))
    } finally {
      onDone(left)
    }
  }

  function offerUnlink(linked) {
    ask({
      title: __('Unlink and delete {0} {1}?', [linked.length, what]),
      message: __(section.unlinkNote),
      label: __('Unlink and delete'),
      onConfirm: () => remove(linked, true),
    })
  }

  ask({
    title: __('Delete {0} {1}?', [names.length, what]),
    message: section.deleteNote ? __(section.deleteNote) : __('This cannot be undone.'),
    label: __('Delete'),
    onConfirm: () => remove(names, false),
  })
}
