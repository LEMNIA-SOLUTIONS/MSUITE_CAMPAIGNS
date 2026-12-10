// Whether a DocType's names are shown translated, as in Frappe CRM.
export function isTranslatable(doctype) {
  const translatedDoctypes = window.translated_doctypes || []
  return translatedDoctypes.includes(doctype)
}
