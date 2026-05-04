/**
 * 路由守卫配置
 * 处理路由跳转前的权限校验、登录状态检查等
 */
import type { Router } from 'vue-router'
import { useUserStore } from '@/stores/modules/user'
import { usePermissionStore } from '@/stores/modules/permission'
import { useMenuStore } from '@/stores/modules/menu'
import NProgress from 'nprogress'
/**
 * 设置路由守卫
 */
export function setupRouterGuards(router: Router) {
  // 前置守卫
  router.beforeEach(async (to, from, next) => {
    NProgress.start()
    const userStore = useUserStore()
    const permissionStore = usePermissionStore()
    const menuStore = useMenuStore()

    // 检查是否需要登录
    if (to.meta?.noAuth) {
      // 不需要登录的路由直接放行
      next()
      return
    }

    // 检查用户是否已登录
    if (!userStore.isLoggedIn) {
      // 未登录，跳转到登录页
      next({ path: '/login'})
      return
    }

    // 已登录，检查权限
    if (!permissionStore.isMenuGenerated) {
      // 菜单未生成，先生成菜单
      await generateRoutes(userStore, permissionStore, menuStore)
      // 重新跳转当前路由
      next({ ...to, replace: true })
      return
    }

    // 检查路由权限
    if (!hasPermission(to, userStore)) {
      // 无权限，跳转到404或首页
      next({ path: '/404' })
      return
    }

    // 更新菜单激活状态
    menuStore.setActiveSidebarMenu(to.path)
    menuStore.generateBreadcrumb(to.path)

    next()
  })

  // 后置守卫
  router.afterEach((to) => {
    NProgress.done()
    // 设置页面标题
    if (to.meta?.title) {
      document.title = `${to.meta.title} - Vue3 Admin`
    }
  })

  // 错误处理
  router.onError((error) => {
    NProgress.done()
    console.error('路由错误:', error)
  })
}

/**
 * 生成路由和菜单
 */
async function generateRoutes(
  userStore: ReturnType<typeof useUserStore>,
  permissionStore: ReturnType<typeof usePermissionStore>,
  menuStore: ReturnType<typeof useMenuStore>
) {
  // 获取用户权限
  const permissions = userStore.permissions || []

  // 生成可访问路由
  permissionStore.generateRoutes(permissions)

  // 初始化菜单
  menuStore.initMenus()
}

/**
 * 检查路由权限
 */
function hasPermission(
  to: any,
  userStore: ReturnType<typeof useUserStore>
): boolean {
  // 如果没有设置权限要求，默认通过
  if (!to.meta?.roles && !to.meta?.permissions) {
    return true
  }

  const roles = userStore.roles || []
  const permissions = userStore.permissions || []

  // 检查角色
  if (to.meta?.roles && to.meta.roles.length > 0) {
    const hasRole = roles.some((role) => to.meta.roles.includes(role))
    if (!hasRole) {
      return false
    }
  }

  // 检查权限
  if (to.meta?.permissions && to.meta.permissions.length > 0) {
    const hasPermission = permissions.some((perm) =>
      to.meta.permissions.includes(perm)
    )
    if (!hasPermission) {
      return false
    }
  }

  return true
}

/**
 * 动态添加路由
 */
export function addRoutes(router: Router, routes: any[]) {
  routes.forEach((route) => {
    router.addRoute(route)
  })
}