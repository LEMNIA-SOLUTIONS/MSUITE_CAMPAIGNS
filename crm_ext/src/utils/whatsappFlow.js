// WhatsApp Flows: Meta's choices and limits, and turning a saved flow into the
// builder's screens and back. The server checks the rules again on save.

export const CATEGORIES = [
  { value: 'SIGN_UP', label: 'Sign Up' },
  { value: 'SIGN_IN', label: 'Sign In' },
  { value: 'APPOINTMENT_BOOKING', label: 'Appointment Booking' },
  { value: 'LEAD_GENERATION', label: 'Lead Generation' },
  { value: 'CONTACT_US', label: 'Contact Us' },
  { value: 'CUSTOMER_SUPPORT', label: 'Customer Support' },
  { value: 'SURVEY', label: 'Customer Feedback Survey' },
  { value: 'SHOPPING', label: 'Shopping' },
  { value: 'OTHER', label: 'Other' },
]

export const VERSIONS = ['6.0', '6.1', '6.2', '6.3', '7.0', '7.1', '7.2', '7.3']

// `short` is what the canvas shows. `display` ones only show something, the others take an answer.
export const FIELD_TYPES = [
  { value: 'TextInput', label: 'Text Input', short: 'Text' },
  { value: 'TextArea', label: 'Text Area', short: 'Long text' },
  { value: 'DatePicker', label: 'Date Picker', short: 'Date' },
  { value: 'Dropdown', label: 'Dropdown', short: 'Dropdown' },
  { value: 'RadioButtonsGroup', label: 'Radio Buttons', short: 'Radio' },
  { value: 'CheckboxGroup', label: 'Checkbox Group', short: 'Checkbox' },
  { value: 'OptIn', label: 'Opt-In', short: 'Opt-in' },
  { value: 'TextHeading', label: 'Heading', short: 'Heading', display: true },
  { value: 'TextSubheading', label: 'Subheading', short: 'Subheading', display: true },
  { value: 'TextBody', label: 'Body Text', short: 'Body', display: true },
  { value: 'TextCaption', label: 'Caption', short: 'Caption', display: true },
  { value: 'Image', label: 'Image', short: 'Image', display: true },
  { value: 'EmbeddedLink', label: 'Embedded Link', short: 'Link', display: true },
  { value: 'Footer', label: 'Footer Button', short: 'Button', display: true },
]

export const MAX_SCREENS = 10
export const MAX_FIELDS = 30
export const MAX_CTA = 20
export const MAX_TITLE = 80

// WhatsApp refuses a number in a screen ID
const SCREEN_ID = /^[A-Z][A-Z_]{0,79}$/
export const NO_NUMBERS = 'WhatsApp does not accept numbers here. Use letters and underscores, such as CUSTOMER_DETAILS.'
const FIELD_NAME = /^[a-z][a-z0-9_]*$/
// Meta refuses a part of the form with a setting that part does not have
const HELPER_TEXT = ['TextInput', 'TextArea', 'DatePicker']
const FIRST_VALUE = ['TextInput', 'TextArea', 'DatePicker', 'Image', 'EmbeddedLink']

export const fieldType = (type) => FIELD_TYPES.find((t) => t.value === type) || { value: type, label: type, short: type }
export const isDisplay = (type) => Boolean(fieldType(type).display)
export const isChoice = (type) => ['Dropdown', 'RadioButtonsGroup', 'CheckboxGroup'].includes(type)
export const isText = (type) => ['TextInput', 'TextArea'].includes(type)
export const hasHelperText = (type) => HELPER_TEXT.includes(type)
export const hasErrorMessage = (type) => HELPER_TEXT.includes(type) || isChoice(type)
export const hasFirstValue = (type) => FIRST_VALUE.includes(type)

let lastId = 0
export const newId = () => `new-${++lastId}`

export function emptyFlow() {
  return { flow_name: '', whatsapp_account: '', categories: [], description: '', flow_cta: 'Open Form', data_api_version: '6.0', screens: [] }
}

/** A new screen, with an ID no other screen has. */
export function newScreen(screens) {
  const letter = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].find((l) => !screens.some((s) => s.screen_id === `SCREEN_${l}`))
  return { id: newId(), name: '', screen_id: `SCREEN_${letter}`, screen_title: `Screen ${screens.length + 1}`, terminal: false, refresh_on_back: false, success_message: '', saved: false, fields: [] }
}

/** A new field, with a name no field of the flow has: the answers of all screens are sent together. */
export function newField(screens) {
  const names = screens.flatMap((s) => s.fields.map((f) => f.field_name))
  let number = names.length + 1
  while (names.includes(`field_${number}`)) number++
  return {
    id: newId(), field_name: `field_${number}`, field_type: 'TextInput', label: '', required: false, options: [],
    helper_text: '', error_message: '', init_value: '', min_chars: '', max_chars: '', min_date: '', max_date: '', unavailable_dates: '',
  }
}

/** Any text as a name of the given kind: lower case for an answer, upper case for a screen. */
export function asName(text, upper = false) {
  const name = String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')
  return upper ? name.toUpperCase() : name
}

function parseList(raw, otherwise) {
  if (Array.isArray(raw)) return raw
  try {
    const parsed = JSON.parse(raw || '[]')
    return Array.isArray(parsed) ? parsed : otherwise
  } catch {
    return otherwise
  }
}

/** A saved WhatsApp Flow as the builder's flow: each screen holds its fields. */
export function fromDoc(doc) {
  const screens = (doc.screens || []).map((s) => ({
    id: s.name || newId(),
    name: s.name || '',
    screen_id: s.screen_id || '',
    screen_title: s.screen_title || '',
    terminal: Boolean(s.terminal),
    refresh_on_back: Boolean(s.refresh_on_back),
    success_message: s.success_message || '',
    // its ID is locked, unless WhatsApp does not accept it
    saved: SCREEN_ID.test(s.screen_id),
    fields: (doc.fields || [])
      .filter((f) => f.screen === s.screen_id)
      .map((f) => ({
        id: f.name || newId(),
        field_name: f.field_name || '',
        field_type: f.field_type || 'TextInput',
        label: f.label || '',
        required: Boolean(f.required),
        options: parseList(f.options, []).map((o) => ({ ...o })),
        helper_text: f.helper_text || '',
        error_message: f.error_message || '',
        init_value: f.init_value || '',
        // 0 is how the database keeps "no limit"
        min_chars: f.min_chars || '',
        max_chars: f.max_chars || '',
        min_date: f.min_date || '',
        max_date: f.max_date || '',
        unavailable_dates: f.unavailable_dates || '',
      })),
  }))
  return {
    flow_name: doc.flow_name || '',
    whatsapp_account: doc.whatsapp_account || '',
    // an old flow has one category as plain text
    categories: parseList(doc.category, [doc.category]).filter(Boolean),
    description: doc.description || '',
    flow_cta: doc.flow_cta || '',
    data_api_version: doc.data_api_version || '6.0',
    screens,
  }
}

/** What `save_flow` of msuite_whatsapp takes. */
export function toPayload(flow, name = '') {
  return {
    name,
    flow_name: flow.flow_name.trim(),
    whatsapp_account: flow.whatsapp_account,
    category: JSON.stringify(flow.categories),
    description: flow.description,
    flow_cta: flow.flow_cta,
    data_api_version: flow.data_api_version,
    screens: flow.screens.map(({ id, name: row, screen_id, screen_title, terminal, refresh_on_back, success_message }) => ({
      uid: id, name: row || undefined, screen_id, screen_title, terminal, refresh_on_back, success_message: terminal ? success_message : '',
    })),
    fields: flow.screens.flatMap((screen) =>
      screen.fields.map((f) => {
        const type = f.field_type
        const limit = (value) => (isText(type) && value !== '' && value !== null ? Number(value) : undefined)
        const date = (value) => (type === 'DatePicker' ? value : undefined)
        return {
          screen_uid: screen.id,
          field_name: f.field_name,
          field_type: type,
          label: f.label,
          required: !isDisplay(type) && f.required,
          options: isChoice(type) ? f.options : undefined,
          helper_text: hasHelperText(type) ? f.helper_text : '',
          error_message: hasErrorMessage(type) ? f.error_message : '',
          init_value: hasFirstValue(type) ? f.init_value : '',
          min_chars: type === 'TextInput' ? limit(f.min_chars) : undefined,
          max_chars: limit(f.max_chars),
          min_date: date(f.min_date),
          max_date: date(f.max_date),
          unavailable_dates: date(f.unavailable_dates),
        }
      }),
    ),
  }
}

export const hasNumber = (screen) => /[0-9]/.test(screen.screen_id)

/** The screens nobody can fill in or read anything on. WhatsApp refuses such a flow. */
export const emptyScreens = (flow) => flow.screens.filter((s) => !s.fields.length)

/**
 * What stops the flow from being saved, the first problem first.
 *
 * @returns {{ message: string, args?: any[], key: string, screen?: string, field?: string }[]}
 *   `key` is the setting to correct; `screen` and `field` are the ids of what holds it.
 */
export function problems(flow) {
  const found = []
  const add = (key, message, args, at = {}) => found.push({ key, message, args, ...at })
  if (!flow.flow_name.trim()) add('flow_name', 'Enter a name for the flow.')
  if (!flow.whatsapp_account) add('whatsapp_account', 'Select a WhatsApp account.')
  if (!flow.categories.length) add('categories', 'Select at least one category.')
  if (flow.flow_cta.length > MAX_CTA) add('flow_cta', 'Use at most {0} characters.', [MAX_CTA])
  if (!flow.screens.length) add('screens', 'Add at least one screen.')
  else if (!flow.screens.some((s) => s.terminal)) add('screens', 'Mark one screen as the final screen.')

  const names = flow.screens.flatMap((s) => s.fields.filter((f) => !isDisplay(f.field_type)).map((f) => f.field_name))
  for (const screen of flow.screens) {
    const at = { screen: screen.id }
    if (hasNumber(screen)) add('screen_id', NO_NUMBERS, [], at)
    else if (!SCREEN_ID.test(screen.screen_id)) add('screen_id', 'Use capital letters and underscores, such as CUSTOMER_DETAILS.', [], at)
    else if (flow.screens.filter((s) => s.screen_id === screen.screen_id).length > 1) add('screen_id', 'Another screen has this ID.', [], at)
    if (!screen.screen_title.trim()) add('screen_title', 'Enter a title for the screen.', [], at)
    for (const field of screen.fields) {
      const here = { screen: screen.id, field: field.id }
      const type = field.field_type
      const sameName = isDisplay(type)
        ? screen.fields.filter((f) => f.field_name === field.field_name).length > 1
        : names.filter((n) => n === field.field_name).length > 1 || screen.fields.some((f) => f !== field && f.field_name === field.field_name)
      if (!FIELD_NAME.test(field.field_name)) add('field_name', 'Use small letters, numbers and underscores, such as customer_name.', [], here)
      else if (sameName) add('field_name', 'Another field of this flow has this name.', [], here)
      if (!isDisplay(type) && !field.label.trim()) add('label', 'Enter a label.', [], here)
      if (isChoice(type)) {
        const ids = field.options.map((o) => o.id)
        if (!field.options.length) add('options', 'Add at least one option.', [], here)
        else if (field.options.some((o) => !o.id || !o.title)) add('options', 'Each option needs a title and an ID.', [], here)
        else if (new Set(ids).size < ids.length) add('options', 'Two options have the same ID.', [], here)
      }
      if (isText(type)) {
        const [min, max] = [type === 'TextInput' ? field.min_chars : '', field.max_chars].map((v) => (v === '' || v === null ? null : Number(v)))
        const bad = [min, max].some((v) => v !== null && (v < 0 || !Number.isInteger(v)))
        if (bad) add('chars', 'Use a whole number, 0 or more.', [], here)
        else if (min !== null && max !== null && min > max) add('chars', 'The minimum is more than the maximum.', [], here)
      }
    }
  }
  return found
}
