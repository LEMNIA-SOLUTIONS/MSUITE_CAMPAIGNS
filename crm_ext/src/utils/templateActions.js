// Enable, disable and delete a template, from the list and from its own page.
// A template here is { doctype, name, label, onMeta }; `onMeta` is for WhatsApp: Meta has it too.
import { call, toast } from 'frappe-ui'
import { globalStore } from '@/stores/global'

const WHATSAPP = 'WhatsApp Templates'
const API = 'msuite_campaigns.broadcast.api.v1.template'

/** A server message as plain text: Frappe puts links in some of them. */
function plain(html) {
  return new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim()
}

/** Turns a template on or off for broadcasts. Returns what the server answered (the saved Email Template), or null when it failed. */
export async function setTemplateEnabled({ doctype, name, label }, enabled) {
  const value = enabled ? 1 : 0
  try {
    // The status of a WhatsApp template is Meta's, so it has a switch of its own
    const res =
      doctype === WHATSAPP
        ? await call(`${API}.set_whatsapp_enabled`, { name, enabled: value })
        : await call('frappe.client.set_value', { doctype, name, fieldname: 'enabled', value })
    toast.success(enabled ? __('{0} is enabled', [label]) : __('{0} is disabled. Broadcasts cannot use it.', [label]))
    return res
  } catch (err) {
    toast.error(plain(err.messages?.[0]) || __('Could not change the template'))
    return null
  }
}

/**
 * Asks, then deletes templates. Asks again for those that broadcasts use, as the other lists do.
 *
 * @param {object[]} templates
 * @param {(kept: string[]) => void} onDone Gets the names of those that are not deleted (yet).
 * @param {() => void} [onStart] Called when a delete starts.
 */
export function confirmDeleteTemplates(templates, onDone, onStart) {
  const onMeta = templates.some((template) => template.onMeta)
  ask({
    title: templates.length === 1 ? __('Delete {0}?', [templates[0].label]) : __('Delete {0} templates?', [templates.length]),
    message: [
      onMeta && __('Those on WhatsApp are deleted there too, in every language they have.'),
      __('This cannot be undone. To only stop using a template, disable it.'),
    ],
    action: __('Delete'),
    run: () => remove(templates, false, onDone, onStart),
  })
}

async function remove(templates, unlink, onDone, onStart) {
  onStart?.()
  const kept = []
  const linked = []
  const reasons = []
  // one after the other: each can be a request to Meta
  for (const template of templates) {
    let res
    try {
      res = await call(`${API}.delete_template`, { doctype: template.doctype, name: template.name, unlink: unlink ? 1 : 0 })
    } catch (err) {
      res = { reason: plain(err.messages?.[0]) || __('it could not be deleted') }
    }
    // such as that Meta refused it
    for (const message of res.messages || []) toast.warning(message)
    if (res.deleted) continue
    kept.push(template.name)
    if (res.linked) linked.push(template)
    else reasons.push(`${template.label}: ${plain(res.reason)}`)
  }

  const deleted = templates.length - kept.length
  if (deleted) toast.success(templates.length === 1 ? __('Template deleted') : __('Deleted {0}', [deleted]))
  if (reasons.length) {
    const lines = reasons.slice(0, 3)
    if (reasons.length > 3) lines.push(__('and {0} more', [reasons.length - 3]))
    toast.error(__('Not deleted: {0}', [lines.join('; ')]))
  }
  onDone(kept)
  if (!linked.length) return

  // broadcasts use these: they get their own question instead of an error
  ask({
    title: linked.length === 1 ? __('Unlink and delete {0}?', [linked[0].label]) : __('Unlink and delete {0} templates?', [linked.length]),
    message: [
      __('Broadcasts still use it. They and their reports are kept, but no longer show their template.'),
      __('A draft needs a new template before it can send, and failed messages cannot be sent again.'),
      linked.some((template) => template.onMeta) && __('It is deleted from WhatsApp too.'),
      __('This cannot be undone.'),
    ],
    cancel: __('Keep it'),
    action: __('Unlink and delete'),
    run: () => remove(linked, true, onDone, onStart),
  })
}

function ask({ title, message, cancel, action, run }) {
  globalStore().$dialog({
    title,
    message: message.filter(Boolean).join(' '),
    size: 'sm',
    actions: [
      { label: cancel || __('Cancel'), onClick: ({ close }) => close() },
      { label: action, variant: 'solid', theme: 'red', onClick: ({ close }) => (close(), run()) },
    ],
  })
}
