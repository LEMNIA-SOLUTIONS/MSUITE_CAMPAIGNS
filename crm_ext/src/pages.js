// The pages added to Frappe CRM: a list and a record page for each DocType.
// Route names match what the pages navigate to.
import BroadcastForm from '@/components/BroadcastForm.vue'
import RecipientListForm from '@/components/RecipientListForm.vue'
import FlowResponsesDialog from '@/components/FlowResponsesDialog.vue'
import EmailTemplateForm from '@/pages/EmailTemplateForm.vue'
import TemplateList from '@/pages/TemplateList.vue'
import WhatsAppFlowForm from '@/pages/WhatsAppFlowForm.vue'
import WhatsAppTemplateForm from '@/pages/WhatsAppTemplateForm.vue'
import UnsubscribeList from '@/pages/UnsubscribeList.vue'
import UnsubscribeRecord from '@/pages/UnsubscribeRecord.vue'

export const FLOW_DELETE_NOTE = 'They are deleted here, not on WhatsApp. Templates with a button that opens one of them need another flow. This cannot be undone.'

export const SECTIONS = [
  {
    // Email and WhatsApp templates on one list page, each kind with its own record page.
    // `docname` "new" opens an empty one.
    label: 'Templates',
    icon: 'file-text',
    listRoute: 'Templates',
    path: '/templates',
    page: TemplateList,
    records: [
      { name: 'Email Template', path: '/templates/email/:docname', form: EmailTemplateForm },
      { name: 'WhatsApp Template', path: '/templates/whatsapp/:docname', form: WhatsAppTemplateForm },
    ],
  },
  {
    label: 'WhatsApp Flows',
    icon: 'workflow',
    doctype: 'WhatsApp Flow',
    listRoute: 'WhatsApp Flows',
    recordRoute: 'WhatsApp Flow',
    path: '/whatsapp-flows',
    // the sidebar row shows only when campaignsAccess has this
    needs: 'hasWhatsAppFlows',
    form: WhatsAppFlowForm,
    // one more choice in the list's "⋯" menu, which opens this dialog
    menuDialog: { label: 'View Responses', component: FlowResponsesDialog },
    columns: [
      { key: 'flow_name', label: 'Name', width: '2fr' },
      { key: 'status', label: 'Status', width: '1fr', type: 'status' },
      { key: 'whatsapp_account', label: 'WhatsApp account', width: '1.5fr' },
      { key: 'description', label: 'Description', width: '2.5fr' },
      { key: 'modified', label: 'Last modified', width: '1.4fr', type: 'datetime' },
    ],
    searchField: 'flow_name',
    filters: [
      { key: 'flow_name', label: 'Name', type: 'text' },
      { key: 'status', label: 'Status', type: 'select', options: ['Draft', 'Published', 'Deprecated', 'Blocked', 'Throttled'] },
    ],
    deleteMethod: 'msuite_whatsapp.api.v1.app.crud.bulk_delete_flows',
    deleteNote: FLOW_DELETE_NOTE,
  },
  {
    label: 'Recipients',
    icon: 'users',
    doctype: 'Recipient List',
    // from CRM 16.11 its list is CRM's own list page (see crmLists.js)
    crmList: true,
    listRoute: 'Recipient Lists',
    recordRoute: 'Recipient List',
    path: '/recipient-lists',
    newLabel: 'New Recipient List',
    form: RecipientListForm,
    columns: [
      { key: 'list_name', label: 'List name', width: '2fr' },
      { key: 'source', label: 'Source', width: '1fr' },
      { key: 'total_contacts', label: 'Contacts', width: '1fr', type: 'number' },
      { key: 'valid_phone_count', label: 'Valid phones', width: '1fr', type: 'number' },
      { key: 'valid_email_count', label: 'Verified emails', width: '1fr', type: 'number' },
      { key: 'modified', label: 'Last modified', width: '1.4fr', type: 'datetime' },
    ],
    searchField: 'list_name',
    filters: [
      { key: 'list_name', label: 'List name', type: 'text' },
      { key: 'source', label: 'Source', type: 'select', options: ['Manual', 'CSV Upload', 'DocType Import'] },
    ],
    deleteMethod: 'msuite_campaigns.audience.api.v1.recipient_list.bulk_delete_recipient_lists',
    // the same for one record, from its page
    deleteOneNote: 'The list and its contacts are deleted. This cannot be undone.',
    unlinkOneNote: 'Broadcasts or automations still use this list. They are kept, but they will no longer have a recipient list, so a draft broadcast or automation step needs a new one before it can send. A broadcast that is sending keeps its list. This cannot be undone.',
    deleteNote: 'The lists and their contacts are deleted. A list a broadcast uses is kept. This cannot be undone.',
    unlinkNote: 'Broadcasts or automations still use these lists. They are kept, but they will no longer have a recipient list, so a draft broadcast or automation step needs a new one before it can send. A broadcast that is sending keeps its list. This cannot be undone.',
  },
  {
    label: 'Broadcasts',
    icon: 'send',
    doctype: 'Broadcast',
    crmList: true,
    listRoute: 'Broadcasts',
    recordRoute: 'Broadcast',
    path: '/broadcasts',
    newLabel: 'New Broadcast',
    form: BroadcastForm,
    columns: [
      { key: 'title', label: 'Title', width: '2fr' },
      { key: 'status', label: 'Status', width: '1.2fr', type: 'status' },
      { key: 'recipient_list', label: 'Recipient list', width: '1.5fr' },
      { key: 'total_recipients', label: 'Recipients', width: '1fr', type: 'number' },
      { key: 'scheduled_time', label: 'Scheduled', width: '1.4fr', type: 'datetime' },
      { key: 'modified', label: 'Last modified', width: '1.4fr', type: 'datetime' },
    ],
    searchField: 'title',
    filters: [
      { key: 'title', label: 'Title', type: 'text' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: ['Draft', 'Scheduled', 'Queued', 'In Progress', 'Paused', 'Completed', 'Partially Failed', 'Failed', 'Cancelled'],
      },
      { key: 'recipient_list', label: 'Recipient list', type: 'text' },
    ],
    deleteMethod: 'msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts',
    // the same for one record, from its page
    deleteOneNote: 'The broadcast and its recipient report are deleted. This cannot be undone.',
    unlinkOneNote: 'Messages sent by this broadcast still point at it. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone.',
    deleteNote: 'The broadcasts and their recipient reports are deleted. A broadcast that is sending is kept. This cannot be undone.',
    unlinkNote: 'Messages sent by these broadcasts still point at them. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone.',
  },
  {
    // Its own list page instead of RecordList; from CRM 16.11 CRM's, for those who may read the records
    crmList: true,
    label: 'Unsubscribes',
    icon: 'mail-x',
    doctype: 'Email Unsubscribe',
    listRoute: 'Unsubscribes',
    recordRoute: 'Unsubscribe',
    path: '/unsubscribes',
    page: UnsubscribeList,
    form: UnsubscribeRecord,
    searchField: 'email',
    deleteMethod: 'msuite_campaigns.broadcast.api.v1.unsubscribes.delete_unsubscribes',
    // the same for one record, from its page
    deleteOneNote: 'Broadcast emails will reach this address again: its email opt-outs on CRM Contacts and recipient lists are cleared too. This cannot be undone.',
    deleteNote: 'Broadcast emails will reach these addresses again: their email opt-outs on CRM Contacts and recipient lists are cleared too. This cannot be undone.',
  },
]

/** Each CRM route added, with the section and the kind of page it shows. */
export const ROUTES = SECTIONS.flatMap((section) => [
  { name: section.listRoute, path: section.path, section, kind: 'list' },
  ...(section.recordRoute
    ? [{ name: section.recordRoute, path: `${section.path}/:docname`, section, kind: 'record', form: section.form }]
    : []),
  ...(section.records || []).map((record) => ({ ...record, section, kind: 'record' })),
])

/**
 * The address CRM (from 16.11) gives a DocType without a page of its own, or null for a section of
 * more than one DocType. Rows of its "Customize sidebar", linked records and search open it.
 */
export function crmPath(section) {
  return section.doctype ? `/${section.doctype.toLowerCase().replaceAll(' ', '-')}` : null
}

/** The names of a section's routes: its list and its record pages. */
export function sectionRouteNames(section) {
  return ROUTES.filter((route) => route.section === section).map((route) => route.name)
}

export function routeFor(name) {
  return ROUTES.find((route) => route.name === name)
}
