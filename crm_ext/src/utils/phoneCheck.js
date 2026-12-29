import { call } from 'frappe-ui'

// The server's verdict on a typed phone number, by the rules that a saved list uses.
// `region` is the country of a number without a country code; blank is the site's own.
// Without an answer (no connection, or no access to Recipient Lists) only the look of the
// number is checked, and `verdict` is null: the server checks it again on save or launch.
export async function checkPhone(raw, region = '') {
  const error = __('Enter a valid phone number, with the country code if it is from another country')
  if (!/^\+?[\d\s().-]+$/.test(raw) || raw.replace(/\D/g, '').length < 7) return { error, verdict: null }
  try {
    const verdict = await call('msuite_campaigns.audience.api.v1.recipient_list.validate_phone', {
      raw_phone: raw,
      default_region: region || '',
    })
    return verdict?.status === 'Valid' ? { error: '', verdict } : { error, verdict: null }
  } catch {
    return { error: '', verdict: null }
  }
}
