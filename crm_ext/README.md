# Recipient List and Broadcast pages in Frappe CRM

Adds "Recipients" and "Broadcasts" to the Frappe CRM sidebar (after Call Logs), with their list, create and edit pages and the launched-broadcast report. Frappe CRM itself is not changed or forked.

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

- `/crm/templates` lists Email and WhatsApp templates, one tab each. A tab shows only when the user may read that kind.
- `/crm/templates/email/<name>` creates (`new`) or edits an Email Template, with the fields of CRM's own template editor. A new one is enabled, so broadcasts can use it.
- **Without `msuite_frontend`:** a row and "New template" of the WhatsApp tab open the Desk form of WhatsApp Templates in a new tab. `get_campaigns_access` tells the page if the app is installed. The Desk form has the same choices: For DocType, Field and Fixed Text beside each variable, and "Submit to Meta".
- **With `msuite_frontend`:** `/crm/templates/whatsapp/<name>` shows MSuite's own template editor (`/msuite/whatsapp/templates/new`, from `msuite_frontend`) in a frame, without MSuite's sidebar and top bar. It depends on that app's route names (`WhatsAppTemplateEditor`, `WhatsAppTemplates`) on the class names in `FRAME_STYLE` and on its theme switch. `CRM_COLOURS` gives it CRM's colours.
- Variables come from a DocType. The email's is its "For" (`reference_doctype`): "Personalise" on the content lists its fields and adds `{{ fieldname }}`; on the subject it is a short menu (`SUBJECT_DETAILS`). The WhatsApp editor has no such choice, so `utils/editorVariables.js` adds "For DocType" and a field beside each variable's sample to it. Fixed text goes into the custom field `msuite_fixed_values` (`broadcast/template_fixed_values.py`), which only the Broadcast form reads. Desk shows the same texts in the column Fixed Text of the variables table. For DocType offers every DocType, for automations; a broadcast fills variables only from those in `RECORD_FILL_DOCTYPES`. Then `addVariablesToSave()` puts `for_doctype` and `field_names` into the editor's own save request. The Broadcast form takes the DocType over from a newly picked template.
- The email page has a "Personalise" picker and a sandboxed live preview. Both pages warn before unsaved work is left.
- "Add file" on the email page attaches a file (a private File in the template's Attachments table, which MSuite Email sends) or places it in the content (a public file: a picture, or a link). `placedUrl()` encodes the first letter of a placed file's name, because MSuite Email attaches every `/files/name` it finds in the content.
- In rich text a picture is dropped in from the computer, dragged to another place, or changed with the buttons that a click on it shows (`utils/pictureDrag.js`). The marker and outline are drawn over the box, never inside it, so they cannot get into an email.
- "Variables" below the content lists each `{{ name }}` and each `[Place]` in brackets, which one click turns into `{{ place }}` (`utils/emailVariables.js`). A choice is written into the subject and content at once: the field's name, or the fixed text itself.
- HTML code pasted into rich text turns the content into HTML (`utils/htmlSource.js`). The preview shows the first branch of an `{% if %}`, and a name such as `q.person`, on which a broadcast fails, is pointed out.
- The rich text box (`RichTextArea.vue`) writes HTML into the page, so it opens only what `utils/simpleHtml.js` accepts. Anything else, and any email with a button, is edited as HTML.
- `RichTextArea.vue` is a small editor of its own: `frappe-ui/editor` would add 1.3 MB to a bundle every CRM page loads.
