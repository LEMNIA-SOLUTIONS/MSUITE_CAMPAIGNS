// Whether the subscription includes Campaigns. Without it, the sidebar has no
// Recipients, Broadcasts and Unsubscribes rows, and their pages show "Locked"
// when opened by their address.
// Display only: the server checks each write against the plan.
import { call } from 'frappe-ui'
import { reactive } from 'vue'

export const campaignsAccess = reactive({
  loaded: false,
  allowed: true,
  // the app with MSuite's own WhatsApp template editor; not every site has it
  hasMsuiteFrontend: true,
})

let loading = null

export function loadCampaignsAccess() {
  if (!loading) {
    loading = call('msuite_campaigns.crm_ext.get_campaigns_access')
      .then((res) => {
        campaignsAccess.allowed = Boolean(res?.allowed)
        campaignsAccess.hasMsuiteFrontend = Boolean(res?.has_msuite_frontend)
      })
      .catch(() => {
        // Could not tell: leave the pages open rather than lock a paying client out
        campaignsAccess.allowed = true
      })
      .finally(() => {
        campaignsAccess.loaded = true
      })
  }
  return loading
}
