// Asks before a page with unsaved changes is left, so typed work is not lost.
import { globalStore } from '@/stores/global'
import { onUnmounted } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'

/**
 * @param {import('vue').Ref<boolean>} dirty Whether the page holds unsaved changes.
 * @param {string} [message] What is lost.
 */
export function useLeaveGuard(dirty, message = 'Your changes to this template will be lost.') {
  const { $dialog } = globalStore()

  onBeforeRouteLeave(() => {
    if (!dirty.value) return true
    return new Promise((resolve) => {
      $dialog({
        title: __('Leave without saving?'),
        message: __(message),
        size: 'sm',
        onClose: () => resolve(false),
        actions: [
          { label: __('Keep editing'), onClick: ({ close }) => close() },
          {
            label: __('Leave'),
            variant: 'solid',
            theme: 'red',
            onClick: ({ close }) => {
              resolve(true)
              close()
            },
          },
        ],
      })
    })
  })

  // closing or reloading the tab: the browser asks in its own words
  const onUnload = (event) => {
    if (dirty.value) event.preventDefault()
  }
  window.addEventListener('beforeunload', onUnload)
  onUnmounted(() => window.removeEventListener('beforeunload', onUnload))
}
