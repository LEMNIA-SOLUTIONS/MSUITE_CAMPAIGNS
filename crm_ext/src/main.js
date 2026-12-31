// Adds the Recipient List and Broadcast pages to a running Frappe CRM, without
// changing CRM itself. msuite_campaigns puts this script on every /crm page.
//
// It waits for CRM's Vue app, adds CRM routes for the pages (each draws nothing
// in CRM's own view), and adds the sidebar items. On those routes it shows the
// page, a separate small Vue app, in CRM's main column, under CRM's header.
import App from './App.vue'
import { crmSection, showsForm, startCrmLists } from './crmLists.js'
import './crmRecords.js'
import { dropKept } from './parts.js'
import { ROUTES, SECTIONS, crmPath } from './pages.js'
import { RouterLink, setHostRouter } from './shims/vue-router.js'
import { startSidebar } from './sidebar.js'
import { startStraightQuotes } from './straightQuotes.js'
import { startTemplateTools } from './templateTools.js'
import { startUnsubscribedEmailBadge } from './unsubscribedEmailBadge.js'
import './style.css'
import {
  Alert,
  Badge,
  Button,
  Dialog,
  ErrorMessage,
  FormControl,
  TextInput,
  frappeRequest,
  setConfig,
} from 'frappe-ui'
import { createApp, reactive } from 'vue'

const GLOBAL_COMPONENTS = { Alert, Badge, Button, Dialog, ErrorMessage, FormControl, TextInput }
// what CRM's view draws on an added route: nothing, the page is drawn here
const EmptyView = { name: 'MsuiteCampaignsPage', render: () => null }

const state = reactive({ route: null })
let container = null

loadStylesheetFirst()
waitFor(() => document.getElementById('app')?.__vue_app__?.config.globalProperties.$router).then(
  start,
)

// Puts this app's stylesheet before CRM's own. It repeats utility classes CRM
// also has (such as `inline-flex`), and of two equal rules the later one wins:
// after CRM's, these copies beat CRM's resets, such as the `[all:unset]` on its
// list rows, and moved the rows of Call Logs and Tasks. The server already adds
// the link first (crm_ext.py); this also covers a page cached from before that.
function loadStylesheetFirst() {
  const ours = document.querySelector('link[data-msuite-crm-ext]')
  const first = document.querySelector('head link[rel="stylesheet"], head style')
  if (ours && first && first !== ours) first.before(ours)
}

function waitFor(get, timeout = 60000) {
  return new Promise((resolve) => {
    const started = Date.now()
    ;(function poll() {
      const value = get()
      if (value) return resolve(value)
      if (Date.now() - started < timeout) setTimeout(poll, 100)
    })()
  })
}

function start(router) {
  setHostRouter(router)
  for (const route of ROUTES) {
    if (router.hasRoute(route.name)) continue
    router.addRoute({ path: route.path, name: route.name, component: EmptyView, meta: { msuite: true } })
    // CRM's own lists live at /<doctype>/view/<type>; send that form of the
    // address to the list instead of a blank page.
    if (route.kind === 'list') {
      router.addRoute({
        path: `${route.path}/view/:viewType?`,
        name: `${route.name} View`,
        redirect: { name: route.name },
        meta: { msuite: true },
      })
    }
  }
  for (const section of SECTIONS) openOurPages(router, section)
  startCrmLists(router)
  // A navigation a guard stopped (such as leaving unsaved changes) stays put.
  router.afterEach((to, from, failure) => {
    if (failure) return
    if (to.path !== from.path) dropKept()
    show(to)
  })
  // Opened straight on one of these pages: CRM matched the URL before these routes
  // existed, so its first navigation goes nowhere. Navigate to the URL again.
  const path = window.location.pathname.replace(/^\/crm/, '') || '/'
  const opened = router.resolve(path + window.location.search + window.location.hash)
  // compared by address: a route that only leads on to a page has no name
  const isOpen = router.currentRoute.value.matched.at(-1)?.path === opened.matched.at(-1)?.path
  if (opened.meta?.msuite && !isOpen) {
    router.replace(opened.fullPath).catch(() => {})
  } else {
    show(router.currentRoute.value)
  }
  startSidebar(router)
  startTemplateTools()
  startUnsubscribedEmailBadge(router)
  startStraightQuotes()
}

// CRM's general list and record pages of these DocTypes lead to the pages here. An exact
// address goes before CRM's own `/:slug`, so CRM itself never opens them.
function openOurPages(router, section) {
  const path = crmPath(section)
  if (!path) return
  // `?view=` names a saved view of CRM's list, which the pages here do not have
  const go = (name) => (to) => {
    const { view, ...query } = to.query
    return { name, params: to.params.docname ? { docname: to.params.docname } : {}, query, hash: to.hash }
  }
  const meta = { msuite: true }
  // the list of these can be CRM's own (see crmLists.js); a CRM without such lists has no address for it
  const list = !section.crmList || !router.hasRoute('Generic List')
  const record = !section.crmList || !router.hasRoute('Generic Record')
  for (const base of [path, `/app${path}`]) {
    if (list) router.addRoute({ path: base, redirect: go(section.listRoute), meta })
    if (list) router.addRoute({ path: `${base}/view/:viewType?`, redirect: go(section.listRoute), meta })
    if (record) router.addRoute({ path: `${base}/:docname`, redirect: go(section.recordRoute), meta })
  }
}

function show(to) {
  // also on CRM's own pages of our records: msuite_core renames "WhatsApp" to "Conversation" where this is missing
  const page = to.meta?.msuite ? 'own' : showsForm(to) ? 'form' : crmSection(to) ? 'crm' : ''
  if (page) document.documentElement.setAttribute('data-msuite-page', page)
  else document.documentElement.removeAttribute('data-msuite-page')
  if (!to.meta?.msuite) {
    state.route = null
    // still there without a page: it draws the dialogs and tabs of ours in CRM's record pages
    place(document.body)
    return
  }
  state.route = { name: to.name, params: { ...to.params }, fullPath: to.fullPath }
  waitFor(mainColumn, 10000).then((column) => state.route && place(column))
}

// CRM's main column: the parent of its header bar, where its pages draw.
function mainColumn() {
  return document.getElementById('app-header')?.parentElement?.parentElement
}

function place(column) {
  if (!container) {
    container = document.createElement('div')
    makeApp().mount(container)
  }
  if (container.parentElement !== column) column.appendChild(container)
  container.className = state.route ? 'flex min-h-0 flex-1 flex-col' : 'contents'
  container.toggleAttribute('data-msuite-pages', Boolean(state.route))
}

function makeApp() {
  setConfig('resourceFetcher', frappeRequest)
  const app = createApp(App, { state })
  for (const [name, component] of Object.entries(GLOBAL_COMPONENTS)) app.component(name, component)
  app.component('RouterLink', RouterLink)
  app.config.globalProperties.__ = (...args) => (window.__ ? window.__(...args) : args[0])
  return app
}
