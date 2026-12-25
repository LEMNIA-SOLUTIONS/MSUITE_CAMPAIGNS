// A template's status in plain words, with its badge colour. Upper-case ones are Meta's.
const STATUSES = {
  Enabled: { label: 'Ready to use', theme: 'green' },
  Disabled: { label: 'Turned off', theme: 'gray' },
  Draft: { label: 'Draft', theme: 'gray' },
  APPROVED: { label: 'Ready to use', theme: 'green' },
  PENDING: { label: 'Waiting for approval', theme: 'orange' },
  IN_APPEAL: { label: 'Under appeal', theme: 'orange' },
  REJECTED: { label: 'Not approved', theme: 'red' },
  PAUSED: { label: 'Paused by WhatsApp', theme: 'orange' },
  DISABLED: { label: 'Disabled by WhatsApp', theme: 'red' },
}

export function templateStatus(status) {
  const words = String(status || '')
  return (
    STATUSES[words] || {
      label: words ? words.charAt(0) + words.slice(1).toLowerCase().replace(/_/g, ' ') : '—',
      theme: 'gray',
    }
  )
}
