// Whether a DocType's names are shown translated, as in Frappe CRM.
export function isTranslatable(doctype) {
  const translatedDoctypes = window.translated_doctypes || []
  return translatedDoctypes.includes(doctype)
}

// The current time on the site's clock, as `YYYY-MM-DD HH:mm:ss`: send times
// are kept in the site's time zone, which may not be the browser's.
export function siteTimeNow() {
  const zone = window.timezone?.system || undefined
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: zone,
      hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  )
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`
}

// A status as people read it. "Partially Failed" is what is stored: some got the message, some did not.
export const statusLabel = (status) => __(status === 'Partially Failed' ? 'Partially Completed' : status)
