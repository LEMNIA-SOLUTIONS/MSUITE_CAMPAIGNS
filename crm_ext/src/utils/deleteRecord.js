// Delete one record from its own page: ask first, and when other records
// still point at it, offer to unlink them and delete again.
import { call, toast } from 'frappe-ui'
import { globalStore } from '@/stores/global'

/**
 * @param {object} opts
 * @param {string} opts.name       the record to delete
 * @param {string} opts.label      what it is called, such as "testing"
 * @param {string} opts.method     bulk delete method taking `names` (and `unlink`)
 * @param {string} opts.note       what deleting does, shown in the question
 * @param {string} [opts.unlinkNote] shown when linked records block the delete
 * @param {Function} opts.onDeleted called once the record is gone
 */
export function confirmDeleteRecord(opts) {
  const { $dialog } = globalStore()

  async function run(unlink) {
    try {
      const res = await call(opts.method, {
        names: JSON.stringify([opts.name]),
        ...(unlink ? { unlink: 1 } : {}),
      })
      const failure = res?.failed?.[0]
      if (!failure) {
        toast.success(__('Deleted {0}', [opts.label]))
        opts.onDeleted()
        return
      }
      if (failure.linked && !unlink && opts.unlinkNote) ask(true)
      else toast.error(__('Not deleted: {0}', [failure.reason]))
    } catch (err) {
      toast.error(err.messages?.[0] || __('Could not delete'))
    }
  }

  function ask(unlink) {
    $dialog({
      title: unlink ? __('Unlink and delete {0}?', [opts.label]) : __('Delete {0}?', [opts.label]),
      message: unlink ? __(opts.unlinkNote) : __(opts.note),
      size: 'sm',
      actions: [
        { label: __('Keep it'), onClick: ({ close }) => close() },
        {
          label: unlink ? __('Unlink and delete') : __('Delete'),
          variant: 'solid',
          theme: 'red',
          onClick: ({ close }) => {
            close()
            run(unlink)
          },
        },
      ],
    })
  }

  ask(false)
}
