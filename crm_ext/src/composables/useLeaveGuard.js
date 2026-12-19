// Ask before leaving a form with unsaved changes: on any navigation inside CRM
// (sidebar, links, back) with a dialog, and on closing or reloading the tab
// with the browser's own prompt.
import { onBeforeRouteLeave } from 'vue-router'
import { onUnmounted } from 'vue'
import { globalStore } from '@/stores/global'

export function useLeaveGuard(isDirty) {
  const { $dialog } = globalStore()

  onBeforeRouteLeave((to, from) => {
    if (!isDirty() || to.fullPath === from.fullPath) return true
    return new Promise((resolve) => {
      let settled = false
      const settle = (leave) => {
        if (settled) return
        settled = true
        resolve(leave)
      }
      $dialog({
        title: __('Leave this page?'),
        message: __('You have unsaved changes. Leave anyway?'),
        size: 'sm',
        onClose: () => settle(false),
        actions: [
          { label: __('Stay'), onClick: ({ close }) => close() },
          {
            label: __('Leave'),
            variant: 'solid',
            theme: 'red',
            onClick: ({ close }) => {
              settle(true)
              close()
            },
          },
        ],
      })
    })
  })

  const onBeforeUnload = (event) => {
    if (!isDirty()) return
    event.preventDefault()
    event.returnValue = ''
  }
  window.addEventListener('beforeunload', onBeforeUnload)
  onUnmounted(() => window.removeEventListener('beforeunload', onBeforeUnload))
}
