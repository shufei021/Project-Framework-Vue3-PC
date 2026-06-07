import router from './router'
import { useUserStore } from './stores/user'
import { getPageTitle } from './utils/page-title'

const whiteList = ['/login']

router.beforeEach((to) => {
  document.title = getPageTitle(to.meta.title)

  const userStore = useUserStore()

  if (userStore.token) {
    if (to.path === '/login') {
      return '/'
    }
    return true
  }

  if (whiteList.includes(to.path)) {
    return true
  }

  return `/login?redirect=${encodeURIComponent(to.fullPath)}`
})
