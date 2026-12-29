# Recipient List and Broadcast pages in Frappe CRM

Adds "Recipients" and "Broadcasts" to the Frappe CRM sidebar (after Call Logs), with their list, create and edit pages and the launched-broadcast report. Frappe CRM itself is not changed or forked. "Export report" on a launched broadcast picks the channel, status and person first (`ExportReportDialog.vue`), and the export of a list (`ExportRecordsDialog.vue`) has the options of Desk's Data Export page and uses its exporter.

## How it works

- `msuite_campaigns/crm_ext.py` is an `after_request` hook. It adds `public/crm_ext/crm_ext.js` and `crm_ext.css` to every `/crm` page Frappe serves.
- The script waits for CRM's Vue app, then:
  - adds CRM routes for `/recipient-lists` and `/broadcasts` (each draws nothing in CRM's own view);
  - adds the two sidebar items, each a copy of CRM's "Call Logs" item;
  - on those routes, shows the page, a separate small Vue app, in CRM's main column. Its header goes in CRM's header bar.
- Pages navigate with CRM's own router (`src/shims/vue-router.js` stands in for `vue-router`).

It depends on CRM's markup and router: the `#app-header` element, frappe-ui's `data-slot="sidebar-item"`, the "Call Logs" item and `#app`'s Vue app. Check the pages after updating Frappe CRM. Built and checked against Frappe CRM v16.5.1.

If a CRM sidebar already has a "Recipients" or "Broadcasts" item, that item is left as it is and no copy is added.

## Build

The built files in `msuite_campaigns/public/crm_ext/` are committed, so a bench needs no build step. After changing anything in `src/`:

```bash
cd crm_ext
yarn install   # or link node_modules from apps/crm/frontend, which has the same packages
yarn build
```

Commit the rebuilt `msuite_campaigns/public/crm_ext/` files with the source change.

## Templates page

"Templates" sits right below Call Logs in CRM's sidebar, for sites whose plan includes Campaigns.

- The status `Partially Failed` shows as "Partially Completed" (`statusLabel` in `utils/index.js`). The stored value is not changed.
- `/crm/templates` lists Email and WhatsApp templates, one tab each. A tab shows only when the user may read that kind. A row and a template's own page can enable, disable and delete it (`utils/templateActions.js`). A disabled one is not offered in a broadcast, and a launch with it is refused, as is a WhatsApp template that is not approved or is for login codes (`broadcast/whatsapp_template_switch.py`); for WhatsApp the switch is the custom field `msuite_disabled`, as the status is Meta's. Deleting one that broadcasts use asks to unlink it from them first (`broadcast/api/v1/template.py`); a scheduled, sending or paused broadcast keeps its template. A WhatsApp template that is on Meta is deleted there too.
- `/crm/templates/email/<name>` creates (`new`) or edits an Email Template, with the fields of CRM's own template editor. A new one is enabled, so broadcasts can use it.
- **Without `msuite_frontend`:** `/crm/templates/whatsapp/<name>` is a form built into CRM (`components/WhatsAppTemplateFields.vue`) with the fields of the Desk form: header, message, For DocType, a field or fixed text for each variable, offer, footer, buttons, login codes, and "Send for approval". It saves through `save_whatsapp_template` of `msuite_whatsapp`. `utils/whatsappTemplate.js` has Meta's limits and button rules; the server checks them again. A carousel, catalogue or multi-product template is read-only there, with "Open in Desk". `get_campaigns_access` tells the page if `msuite_frontend` is installed.
- **With `msuite_frontend`:** `/crm/templates/whatsapp/<name>` shows MSuite's own template editor (`/msuite/whatsapp/templates/new`, from `msuite_frontend`) in a frame (`components/WhatsAppTemplateEditor.vue`), without MSuite's sidebar and top bar. It depends on that app's route names (`WhatsAppTemplateEditor`, `WhatsAppTemplates`) on the class names in `FRAME_STYLE` and on its theme switch. `CRM_COLOURS` gives it CRM's colours.
- Variables come from a DocType. The email's is its "For" (`reference_doctype`): "Personalise" on the content lists its fields and adds `{{ fieldname }}`; on the subject it is a short menu (`SUBJECT_DETAILS`). The WhatsApp editor has no such choice, so `utils/editorVariables.js` adds "For DocType" and a field beside each variable's sample to it. Fixed text goes into the custom field `msuite_fixed_values` (`broadcast/template_fixed_values.py`), which only the Broadcast form reads. Desk shows the same texts in the column Fixed Text of the variables table. For DocType offers every DocType, for automations; a broadcast fills variables only from those in `RECORD_FILL_DOCTYPES`. Then `addVariablesToSave()` puts `for_doctype` and `field_names` into the editor's own save request. The Broadcast form takes the DocType over from a newly picked template.
- The email page has a "Personalise" picker and a sandboxed live preview. Both pages warn before unsaved work is left.
- "Add file" on the email page attaches a file (a private File in the template's Attachments table, which MSuite Email sends) or places it in the content (a public file: a picture, or a link). `placedUrl()` encodes the first letter of a placed file's name, because MSuite Email attaches every `/files/name` it finds in the content.
- In rich text a picture is dropped in from the computer, dragged to another place, or changed with the buttons that a click on it shows (`utils/pictureDrag.js`). The marker and outline are drawn over the box, never inside it, so they cannot get into an email.
- "Variables" below the content lists each `{{ name }}` and each `[Place]` in brackets, which one click turns into `{{ place }}` (`utils/emailVariables.js`). A choice is written into the subject and content at once: the field's name, or the fixed text itself.
- HTML code pasted into rich text turns the content into HTML (`utils/htmlSource.js`). The preview shows the first branch of an `{% if %}`, and a name such as `q.person`, on which a broadcast fails, is pointed out.
- The rich text box (`RichTextArea.vue`) writes HTML into the page, so it opens only what `utils/simpleHtml.js` accepts. Anything else is edited as HTML. A table is accepted only when it is a button of `utils/emailButton.js`; the box holds it as one piece, to choose, edit, drag or remove.
- `RichTextArea.vue` is a small editor of its own: `frappe-ui/editor` would add 1.3 MB to a bundle every CRM page loads.

## WhatsApp Flows page

"WhatsApp Flows" sits below Templates when the site has `msuite_whatsapp` and the user may read WhatsApp Flow (`has_whatsapp_flows` of `get_campaigns_access`).

- `/crm/whatsapp-flows` is the usual list (`RecordList.vue`).
- `/crm/whatsapp-flows/<name>` (`new` for an empty one) is the builder, `pages/WhatsAppFlowForm.vue`: the screens on a canvas, and beside it the settings of the flow, or of the selected screen or field. It has the layout of MSuite's own builder and calls the same `msuite_whatsapp` methods, but does not need `msuite_frontend`.
- `utils/whatsappFlow.js` has Meta's choices and limits, and what stops a save; the server checks them again. A flow can only be changed while it is a draft, as Meta locks it when it is published.
- "View Responses" (`FlowResponsesDialog.vue`) shows the newest 100 people and their answers: of one flow in its "⋯" menu, of all flows in the menu of the list.
- A screen ID has capital letters and underscores only (`SCREEN_A`), because WhatsApp refuses numbers. It is locked after saving, but an old one with a number can still be changed in a draft.
- A draft can be saved with a screen that has no fields, with a warning. It cannot be published, as WhatsApp refuses it.
