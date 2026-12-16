// The pages here run in their own Vue app inside Frappe CRM, so they cannot use
// vue-router's injection. This stands in for 'vue-router' (see vite.config.js):
// every route goes through CRM's own router, set once at start.
import { computed, defineComponent, getCurrentInstance, h, onUnmounted } from 'vue'

let hostRouter = null

export function setHostRouter(router) {
  hostRouter = router
}

export function useRouter() {
  return hostRouter
}

export function useRoute() {
  return hostRouter.currentRoute.value
}

export const routerKey = Symbol('msuite-host-router')
export const routeLocationKey = Symbol('msuite-host-route')

function isNewTabClick(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0
}

export function useLink(props) {
  const route = computed(() => hostRouter.resolve(props.to))
  return {
    route,
    href: computed(() => route.value.href),
    isActive: computed(() => false),
    isExactActive: computed(() => false),
    navigate(event) {
      if (event && isNewTabClick(event)) return
      event?.preventDefault()
      return hostRouter[props.replace ? 'replace' : 'push'](props.to)
    },
  }
}

export const RouterLink = defineComponent({
  name: 'RouterLink',
  props: { to: { type: [String, Object], required: true }, replace: Boolean },
  setup(props, { slots, attrs }) {
    const link = useLink(props)
    return () => h('a', { ...attrs, href: link.href.value, onClick: link.navigate }, slots.default?.())
  },
})

export const RouterView = defineComponent({ name: 'RouterView', render: () => null })

// CRM's router cannot see components of this app, so a leave guard is a global
// guard on it, removed when the component goes away. It runs for every
// navigation while the component is shown, which is each way to leave it.
export function onBeforeRouteLeave(guard) {
  const remove = hostRouter.beforeEach((to, from) => guard(to, from))
  if (getCurrentInstance()) onUnmounted(remove)
  return remove
}
export function onBeforeRouteUpdate() {}
