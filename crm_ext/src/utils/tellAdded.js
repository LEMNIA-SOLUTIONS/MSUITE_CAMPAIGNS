import { toast } from 'frappe-ui'

/** Says how many contacts an import added, and how many of them cannot be sent to. */
export function tellAdded(contacts, skipped = 0) {
  const message = __('{0} contact(s) added', [contacts.length]) +
    (skipped ? ` · ${__('{0} skipped (empty or already in the list)', [skipped])}` : '')
  contacts.length ? toast.success(message) : toast.warning(message)
  // a bad address is marked Invalid as it is added: say how many
  const invalidEmails = contacts.filter((c) => c.email_status === 'invalid').length
  const invalidPhones = contacts.filter((c) => c.raw_phone && ['Invalid', 'Unparseable'].includes(c.phone_status)).length
  if (invalidEmails || invalidPhones)
    toast.warning(
      [
        invalidEmails && __('{0} row(s) have an invalid email address', [invalidEmails]),
        invalidPhones && __('{0} row(s) have an invalid phone number', [invalidPhones]),
      ]
        .filter(Boolean)
        .join(' · ') + ` · ${__('they are not sent to')}`,
    )
}
