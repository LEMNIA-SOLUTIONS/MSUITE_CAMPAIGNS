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
