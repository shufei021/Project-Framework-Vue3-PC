/**
 * 菜单状态管理
 * 管理顶部导航菜单、侧边栏菜单的展开折叠、当前激活菜单等
 */
import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { usePermissionStore } from './permission'

// ============================================================
// 类型定义
// ============================================================

/** 菜单项类型（扩展路由类型） */
export interface MenuItem {
  path: string
  name?: string
  title: string
  icon?: string
  hidden?: boolean
  badge?: number | string
  children?: MenuItem[]
  meta?: Record<string, any>
  redirect?: string
  component?: any
}

/** 展开的菜单 key 列表 */
export type OpenedMenus = string[]

// ============================================================
// Store 定义
// ============================================================

export const useMenuStore = defineStore('menu', () => {
  // ============================================================
  // State - 状态
  // ============================================================

  /** 顶部一级菜单列表 */
  const topMenus = ref<MenuItem[]>([])

  /** 当前侧边栏菜单列表 */
  const sidebarMenus = ref<MenuItem[]>([])

  /** 当前激活的顶部菜单路径 */
  const activeTopMenu = ref<string>('')

  /** 当前激活的侧边栏菜单路径 */
  const activeSidebarMenu = ref<string>('')

  /** 侧边栏展开的子菜单 key 列表 */
  const openedSidebarMenus = ref<OpenedMenus>([])

  /** 面包屑列表 */
  const breadcrumbList = ref<MenuItem[]>([])

  /** 顶部菜单 ↔ 侧边栏菜单映射 */
  const sidebarMenuMap = ref<Record<string, MenuItem[]>>({})

  // ============================================================
  // Getters - 计算属性
  // ============================================================

  /** 当前激活菜单的完整路径 */
  const activeMenuPath = computed(() => {
    return activeSidebarMenu.value || activeTopMenu.value
  })

  /** 顶部菜单列表（转自路由） */
  const topMenuList = computed(() => {
    const permissionStore = usePermissionStore()
    const routes = permissionStore.sidebarMenus

    return routes
      .filter((route) => !route.meta?.hidden && route.meta?.title)
      .map((route) => ({
        path: route.path,
        name: route.name as string,
        title: route.meta?.title as string,
        icon: route.meta?.icon as string,
        children: route.children?.map((child) => ({
          path: child.path,
          name: child.name as string,
          title: child.meta?.title as string,
          icon: child.meta?.icon as string
        }))
      }))
  })

  // ============================================================
  // Actions - 操作
  // ============================================================

  /**
   * 初始化菜单（从路由配置生成）
   */
  const initMenus = () => {
    const permissionStore = usePermissionStore()
    const routes = permissionStore.sidebarMenus

    // 生成顶部菜单
    const topMenuItems = generateTopMenus(routes)
    topMenus.value = topMenuItems

    // 设置默认激活的顶部菜单
    if (topMenuItems.length > 0) {
      activeTopMenu.value = topMenuItems[0].path
      setSidebarMenus(topMenuItems[0].path)
    }
  }

  /**
   * 根据路由生成顶部菜单
   */
  const generateTopMenus = (routes: RouteRecordRaw[]): MenuItem[] => {
    return routes
      .filter((route) => !route.meta?.hidden && route.meta?.title)
      .map((route) => {
        const menuItem: MenuItem = {
          path: route.path,
          name: route.name as string,
          title: route.meta?.title as string,
          icon: route.meta?.icon as string,
          redirect: route.redirect as string
        }

        // 保存子路由到映射表
        if (route.children && route.children.length > 0) {
          const childMenus = generateSidebarMenus(route.children)
          sidebarMenuMap.value[route.path] = childMenus
        }

        return menuItem
      })
  }

  /**
   * 根据路由生成侧边栏菜单
   */
  const generateSidebarMenus = (routes: RouteRecordRaw[]): MenuItem[] => {
    return routes
      .filter((route) => !route.meta?.hidden)
      .map((route) => {
        const menuItem: MenuItem = {
          path: route.path,
          name: route.name as string,
          title: route.meta?.title as string || route.name as string,
          icon: route.meta?.icon as string,
          hidden: route.meta?.hidden as boolean,
          redirect: route.redirect as string
        }

        // 递归处理子菜单
        if (route.children && route.children.length > 0) {
          menuItem.children = generateSidebarMenus(route.children.filter(
            (child) => !child.meta?.hidden
          ))
        }

        return menuItem
      })
  }

  /**
   * 根据顶部菜单路径设置侧边栏菜单
   */
  const setSidebarMenus = (topMenuPath: string) => {
    activeTopMenu.value = topMenuPath
    sidebarMenus.value = sidebarMenuMap.value[topMenuPath] || []

    // 设置第一个菜单为激活
    if (sidebarMenus.value.length > 0) {
      const firstMenu = sidebarMenus.value[0]
      activeSidebarMenu.value = firstMenu.path
    }
  }

  /**
   * 设置侧边栏激活菜单
   */
  const setActiveSidebarMenu = (path: string) => {
    activeSidebarMenu.value = path
  }

  /**
   * 切换侧边栏菜单展开状态
   */
  const toggleSidebarMenu = (path: string) => {
    const index = openedSidebarMenus.value.indexOf(path)
    if (index > -1) {
      openedSidebarMenus.value.splice(index, 1)
    } else {
      openedSidebarMenus.value.push(path)
    }
  }

  /**
   * 设置展开的菜单列表
   */
  const setOpenedMenus = (menus: string[]) => {
    openedSidebarMenus.value = menus
  }

  /**
   * 根据当前路由生成面包屑
   */
  const generateBreadcrumb = (currentPath: string) => {
    const breadcrumbs: MenuItem[] = []

    // 查找顶部菜单
    const topMenu = topMenus.value.find((menu) =>
      currentPath.startsWith(menu.path)
    )

    if (topMenu) {
      breadcrumbs.push(topMenu)

      // 查找侧边栏菜单
      const sidebarMenu = findMenuByPath(sidebarMenus.value, currentPath)
      if (sidebarMenu && sidebarMenu.path !== topMenu.path) {
        breadcrumbs.push(sidebarMenu)
      }
    }

    breadcrumbList.value = breadcrumbs
  }

  /**
   * 递归查找菜单
   */
  const findMenuByPath = (menus: MenuItem[], path: string): MenuItem | null => {
    for (const menu of menus) {
      if (menu.path === path) {
        return menu
      }
      if (menu.children) {
        const found = findMenuByPath(menu.children, path)
        if (found) return found
      }
    }
    return null
  }

  /**
   * 获取菜单徽标数
   */
  const setMenuBadge = (path: string, badge: number | string) => {
    const updateBadge = (menus: MenuItem[]) => {
      for (const menu of menus) {
        if (menu.path === path) {
          menu.badge = badge
          return true
        }
        if (menu.children && updateBadge(menu.children)) {
          return true
        }
      }
      return false
    }

    updateBadge(sidebarMenus.value)
  }

  /**
   * 重置菜单状态
   */
  const resetMenus = () => {
    topMenus.value = []
    sidebarMenus.value = []
    activeTopMenu.value = ''
    activeSidebarMenu.value = ''
    openedSidebarMenus.value = []
    breadcrumbList.value = []
    sidebarMenuMap.value = {}
  }

  // ============================================================
  // 导出
  // ============================================================

  return {
    // State
    topMenus,
    sidebarMenus,
    activeTopMenu,
    activeSidebarMenu,
    openedSidebarMenus,
    breadcrumbList,
    sidebarMenuMap,

    // Getters
    activeMenuPath,
    topMenuList,

    // Actions
    initMenus,
    generateTopMenus,
    generateSidebarMenus,
    setSidebarMenus,
    setActiveSidebarMenu,
    toggleSidebarMenu,
    setOpenedMenus,
    generateBreadcrumb,
    findMenuByPath,
    setMenuBadge,
    resetMenus
  }
}, {
  persist: {
    key: 'menu-store',
    paths: ['activeTopMenu', 'openedSidebarMenus']
  }
})