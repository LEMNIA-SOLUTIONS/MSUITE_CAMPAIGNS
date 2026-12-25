/**
 * The Desk form of a WhatsApp template. It does what MSuite's editor does (variables,
 * fixed text, sending to Meta) on sites without msuite_frontend.
 *
 * @param {string} docname Template name, or "new".
 * @returns {string} Address of the form.
 */
export function deskTemplateUrl(docname) {
  return `/desk/whatsapp-templates/${encodeURIComponent(docname)}`
}
