// What a WhatsApp Template may hold, and Meta's rules for it. The same options and
// rules as the Desk form; the server checks them again when the template is saved.

export const LIMITS = { name: 512, header: 60, body: 1024, productBody: 160, footer: 60, buttons: 10, offer: 16, coupon: 15 }

export const CATEGORIES = [
  { value: 'MARKETING', label: 'Marketing', hint: 'Offers, news and invitations.' },
  { value: 'UTILITY', label: 'Utility', hint: 'Updates about something they asked for, such as a booking.' },
  { value: 'AUTHENTICATION', label: 'Authentication', hint: 'Login codes. WhatsApp writes the message itself.' },
]

export const TEMPLATE_TYPES = [
  { value: 'DEFAULT', label: 'Default' },
  { value: 'FLOW', label: 'Flow' },
  { value: 'ORDER_DETAILS', label: 'Order details' },
  { value: 'CALL_PERMISSION_REQUEST', label: 'Call permission request' },
  { value: 'ORDER_STATUS', label: 'Order status' },
]

export const HEADER_TYPES = [
  { value: '', label: 'None' },
  { value: 'TEXT', label: 'Text' },
  { value: 'IMAGE', label: 'Image', accept: ['jpg', 'jpeg', 'png', 'webp'] },
  { value: 'VIDEO', label: 'Video', accept: ['mp4', 'mov'] },
  { value: 'DOCUMENT', label: 'Document', accept: ['pdf'] },
  { value: 'LOCATION', label: 'Location' },
  { value: 'PRODUCT', label: 'Product' },
]

export const BUTTONS = {
  'Quick Reply': { label: 'Quick Reply', example: 'I am interested', max: 25 },
  'Visit Website': { label: 'Visit Website', example: 'Shop now', max: 40, most: 2 },
  'Call Phone': { label: 'Call Phone', example: 'Call us', max: 40, most: 1 },
  'Voice Call': { label: 'Voice Call (on WhatsApp)', example: 'Call on WhatsApp', max: 40, most: 1 },
  Flow: { label: 'Flow', example: 'Fill the form', max: 40, most: 1 },
  'Copy Offer Code': { label: 'Copy Offer Code', example: 'Copy offer code', max: 40, most: 1 },
  'Request Contact Info': { label: 'Request Contact Info', example: 'Share my number', max: 40, most: 1 },
  OTP: { label: 'OTP', example: 'Copy code', max: 40, most: 1 },
}

const BUTTON_FIELDS = [
  'button_type', 'button_label', 'website_url', 'url_type', 'example_url', 'phone_number', 'voice_call_phone', 'flow',
  'flow_action', 'navigate_screen', 'otp_type', 'autofill_text', 'package_name', 'signature_hash',
]

let lastKey = 0

/** A button row for the form, new or from a saved one. */
export function makeButton(type, saved = {}) {
  const button = Object.fromEntries(BUTTON_FIELDS.map((field) => [field, saved[field] || '']))
  return {
    ...button,
    key: ++lastKey,
    button_type: type,
    url_type: button.url_type || 'Static',
    // a template read from Meta has it in capitals
    flow_action: button.flow_action.toLowerCase() || 'navigate',
    otp_type: button.otp_type || 'COPY_CODE',
    zero_tap_terms_accepted: Boolean(saved.zero_tap_terms_accepted),
  }
}

/** The WhatsApp Button row to save: only the fields its type uses. */
export function buttonRow(button, idx) {
  const type = button.button_type
  const row = { doctype: 'WhatsApp Button', button_type: type, button_label: button.button_label.trim(), sequence: idx + 1 }
  if (type === 'Visit Website') {
    Object.assign(row, {
      website_url: button.website_url.trim(),
      url_type: button.url_type,
      example_url: button.url_type === 'Dynamic' ? button.example_url.trim() : '',
    })
  } else if (type === 'Call Phone') row.phone_number = button.phone_number.replace(/[\s()-]/g, '')
  else if (type === 'Voice Call') row.voice_call_phone = button.voice_call_phone
  else if (type === 'Flow') {
    Object.assign(row, {
      flow: button.flow,
      flow_action: button.flow_action,
      navigate_screen: button.flow_action === 'navigate' ? button.navigate_screen.trim() : '',
    })
  } else if (type === 'OTP') {
    row.otp_type = button.otp_type
    if (button.otp_type !== 'COPY_CODE') {
      Object.assign(row, { package_name: button.package_name.trim(), signature_hash: button.signature_hash.trim() })
    }
    if (button.otp_type === 'ONE_TAP') row.autofill_text = button.autofill_text.trim()
    if (button.otp_type === 'ZERO_TAP') row.zero_tap_terms_accepted = button.zero_tap_terms_accepted ? 1 : 0
  }
  return row
}

// A flow in one of these states opens for customers
const FLOW_OPENS = ['Published', 'Throttled']

/** Search filters for the flows a button can open. `otherAccounts` are those of another business account. */
export function flowFilters(otherAccounts) {
  const filters = [['status', 'in', FLOW_OPENS], ['flow_id', 'is', 'set']]
  return otherAccounts.length ? [...filters, ['whatsapp_account', 'not in', otherAccounts]] : filters
}

/**
 * What stops a Flow button from being sent for approval, or ''.
 * `flow` is what loadFlow found: null when it could not be read, and then only the server can check it.
 */
export function flowError(button, flow, wabaOf) {
  if (flow) {
    if (!flow.flow_id || !FLOW_OPENS.includes(flow.status)) {
      return ['Blocked', 'Deprecated'].includes(flow.status)
        ? __('WhatsApp does not open this flow any more. Select another one.')
        : __('This flow is not published. Publish it first, or select another one.')
    }
    const [own, other] = [wabaOf.template, wabaOf.flow]
    if (own && other && own !== other) return __('This flow belongs to another WhatsApp account. Select a flow of the account that sends the template.')
  }
  if (button.flow_action !== 'navigate') return ''
  if (!button.navigate_screen.trim()) return __('Choose the screen that opens first.')
  if (flow?.screens.length && !flow.screens.some((s) => s.value === button.navigate_screen.trim())) {
    return __('The flow has no screen "{0}". Choose one from the list.', [button.navigate_screen.trim()])
  }
  return ''
}

/** What is wrong with a button, in words that say how to fix it, or ''. */
export function buttonError(button, others) {
  const label = button.button_label.trim()
  const { button_type: type } = button
  if (!label) return __('Write the button label.')
  if (label.length > BUTTONS[type].max) return __('Shorten the label to {0} characters.', [BUTTONS[type].max])
  if (others.some((b) => b.button_label.trim().toLowerCase() === label.toLowerCase())) return __('Two buttons cannot have the same label.')
  if (type === 'Visit Website') {
    const url = button.website_url.trim()
    if (!/^https?:\/\/\S+\.\S+/.test(url)) return __('Enter a web address starting with https://')
    if (button.url_type === 'Dynamic') {
      if (!/\{\{1\}\}$/.test(url)) return __('End the Website URL with {0}.', ['{{1}}'])
      if (!/^https?:\/\/\S+\.\S+/.test(button.example_url.trim())) return __('Give a full example address starting with https://')
    } else if (url.includes('{{')) return __('Set URL Type to Dynamic to use a variable in the address.')
  }
  if (type === 'Call Phone' && !/^\+?\d{7,15}$/.test(button.phone_number.replace(/[\s()-]/g, ''))) {
    return __('Enter the number with its country code, such as +919876543210.')
  }
  if (type === 'Flow' && !button.flow) return __('Select the flow this button opens.')
  if (type === 'OTP' && button.otp_type !== 'COPY_CODE') {
    if (!/^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/.test(button.package_name.trim())) return __('Enter the package name, such as com.example.app.')
    if (!/^[A-Za-z0-9+/=]{11}$/.test(button.signature_hash.trim())) return __('The signature hash has exactly 11 characters.')
    if (button.otp_type === 'ZERO_TAP' && !button.zero_tap_terms_accepted) return __('Accept the terms to use zero tap.')
  }
  return ''
}

// ── Limited-time offer, kept with other settings in one JSON field ──────────

export function readOffer(raw) {
  let settings = {}
  try {
    settings = JSON.parse(raw || '{}') || {}
  } catch {
    // not JSON: the server refuses it too, so a save starts the field again
  }
  const offer = settings.limited_time_offer
  return { text: offer?.text || '', has_expiration: Boolean(offer?.has_expiration) }
}

export function writeOffer(raw, offer) {
  let settings = {}
  try {
    settings = JSON.parse(raw || '{}') || {}
  } catch {
    settings = {}
  }
  if (offer?.text.trim()) settings.limited_time_offer = { text: offer.text.trim(), has_expiration: Boolean(offer.has_expiration) }
  else delete settings.limited_time_offer
  return Object.keys(settings).length ? JSON.stringify(settings) : ''
}
