# CRM pages: Recipient Lists and Broadcasts

Pages for Frappe CRM (`/crm`) to create, edit, launch and review Recipient Lists and Broadcasts without leaving CRM.

They are Vue files for the CRM frontend. They do nothing until they are added to a Frappe CRM build.

## Contents

- `frontend/src/`: new files, at the same paths as in the CRM repo.
  - `components/RecipientListForm.vue`: Recipient List page (add contacts from records, a file or by hand).
  - `components/BroadcastForm.vue`: Broadcast create and edit page.
  - `components/BroadcastReport.vue`: read-only report of a launched Broadcast.
  - `components/FormBlocks.js`, `components/ListViews/DocListView.vue`, `pages/*.vue`, `utils/docList.ts`: shared blocks, list and page wrappers.
- `crm.patch`: changes to three CRM files.
  - `frontend/src/router.js`: the routes.
  - `frontend/src/utils/navigation.js`: the Recipients and Broadcasts sidebar items, shown only when msuite_campaigns is installed.
  - `crm/www/crm.py`: passes the installed apps list to the page.

Made against Frappe CRM v16.5.1.

## Add to a CRM checkout

```bash
cd apps/crm
git apply ../msuite_campaigns/crm_pages/crm.patch
cp -R ../msuite_campaigns/crm_pages/frontend/src/. frontend/src/
cd frontend && yarn build
```

## Server side

The pages use APIs from this app: `get_available_channels`, `launch_broadcast`, `get_broadcast_recipients`, `clone_broadcast` and the Recipient List import APIs. They also use `default_list_data()` on Broadcast and Recipient List for the list columns.
