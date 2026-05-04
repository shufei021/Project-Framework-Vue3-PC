/**
 * 权限状态管理
 * 管理动态路由、菜单权限等
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { constantRoutes, dynamicRoutes } from '@/router/routes'
import { useUserStore } from './user'

// ============================================================
// 类型定义
// ============================================================

/** 权限状态 */
export interface PermissionState {
  /** 可访问的路由 */
  routes: RouteRecordRaw[]
  /** 动态添加的路由 */
  addRoutes: RouteRecordRaw[]
}

// ============================================================
// Store 定义
// ============================================================

export const usePermissionStore = defineStore('permission', () => {
  // ============================================================
  // State - 状态
  // ============================================================

  /** 所有可访问的路由（包含静态路由） */
  const routes = ref<RouteRecordRaw[]>([])

  /** 动态添加的路由 */
  const addRoutes = ref<RouteRecordRaw[]>([])

  /** 左侧菜单列表（扁平化后的） */
  const sidebarMenus = ref<RouteRecordRaw[]>([])

  /** 菜单是否已生成 */
  const isMenuGenerated = ref(false)

  // ============================================================
  // Getters - 计算属性
  // ============================================================

  /** 菜单列表（用于渲染侧边栏、顶部导航等） */
  const menus = computed(() => {
    return sidebarMenus.value.filter((route) => {
      // 过滤掉隐藏的菜单
      return !route.meta?.hidden
    })
  })

  /** 权限路由（只有动态路由） */
  const permissionRoutes = computed(() => addRoutes.value)

  // ============================================================
  // Actions - 操作
  // ============================================================

  /**
   * 根据用户权限生成可访问路由
   * @param userPermissions 用户权限列表
   */
  const generateRoutes = (userPermissions: string[]): RouteRecordRaw[] => {
    const userStore = useUserStore()

    // 过滤动态路由
    const accessedRoutes = filterAsyncRoutes(dynamicRoutes, userPermissions, userStore.roles)

    // 添加 404 路由（必须放在最后）
    accessedRoutes.push({
      path: '/:pathMatch(.*)*',
      redirect: '/404',
      meta: { hidden: true }
    })

    addRoutes.value = accessedRoutes
    routes.value = [...constantRoutes, ...accessedRoutes]

    // 生成菜单
    generateMenus(accessedRoutes)
    isMenuGenerated.value = true

    return accessedRoutes
  }

  /**
   * 递归过滤路由（根据权限）
   */
  const filterAsyncRoutes = (
    routes: RouteRecordRaw[],
    permissions: string[],
    roles: string[]
  ): RouteRecordRaw[] => {
    const res: RouteRecordRaw[] = []

    routes.forEach((route) => {
      const tmp = { ...route }

      // 检查权限
      if (hasRoutePermission(tmp, permissions, roles)) {
        // 递归处理子路由
        if (tmp.children && tmp.children.length > 0) {
          tmp.children = filterAsyncRoutes(tmp.children, permissions, roles)
        }

        res.push(tmp)
      }
    })

    return res
  }

  /**
   * 检查路由是否有权限
   */
  const hasRoutePermission = (
    route: RouteRecordRaw,
    permissions: string[],
    roles: string[]
  ): boolean => {
    if (route.meta) {
      // 检查角色
      const routeRoles = route.meta.roles as string[] | undefined
      if (routeRoles && routeRoles.length > 0) {
        return roles.some((role) => routeRoles.includes(role))
      }

      // 检查权限
      const routePerms = route.meta.permissions as string[] | undefined
      if (routePerms && routePerms.length > 0) {
        return routePerms.some((perm) => permissions.includes(perm))
      }
    }

    // 没有设置权限限制，默认可访问
    return true
  }

  /**
   * 根据路由生成菜单
   */
  const generateMenus = (routes: RouteRecordRaw[]) => {
    const menus: RouteRecordRaw[] = []

    routes.forEach((route) => {
      // 跳过隐藏的路由
      if (route.meta?.hidden) return

      // 跳过没有标题的路由
      if (!route.meta?.title) {
        // 如果子路由有标题，仍然添加
        if (route.children && route.children.length > 0) {
          const childWithTitle = route.children.filter(
            (child) => child.meta?.title && !child.meta?.hidden
          )
          if (childWithTitle.length === 0) return
        } else {
          return
        }
      }

      const menu: RouteRecordRaw = {
        ...route,
        children: route.children ? generateMenus(route.children) : undefined
      }

      menus.push(menu)
    })

    sidebarMenus.value = menus
  }

  /**
   * 重置路由
   */
  const resetRoutes = () => {
    routes.value = []
    addRoutes.value = []
    sidebarMenus.value = []
    isMenuGenerated.value = false
  }

  // ============================================================
  // 导出
  // ============================================================

  return {
    // State
    routes,
    addRoutes,
    sidebarMenus,
    isMenuGenerated,

    // Getters
    menus,
    permissionRoutes,

    // Actions
    generateRoutes,
    generateMenus,
    filterAsyncRoutes,
    resetRoutes
  }
})