/**
 * 标签页状态管理
 * 管理多标签页导航的打开、关闭、切换等操作
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RouteLocationNormalized, RouteRecordName } from 'vue-router'
import router from '@/router'

// ============================================================
// 类型定义
// ============================================================

/** 标签页项 */
export interface TagView {
  /** 路由路径 */
  path: string
  /** 路由名称 */
  name: RouteRecordName
  /** 标签标题 */
  title: string
  /** 图标 */
  icon?: string
  /** 是否固定（不可关闭） */
  affix?: boolean
  /** 路由查询参数 */
  query?: Record<string, any>
  /** 路由元信息 */
  meta?: Record<string, any>
  /** 完整路由路径（含查询参数） */
  fullPath?: string
}

// ============================================================
// Store 定义
// ============================================================

export const useTabsStore = defineStore('tabs', () => {
  // ============================================================
  // State - 状态
  // ============================================================

  /** 已打开的标签页列表 */
  const visitedViews = ref<TagView[]>([])

  /** 缓存的视图名称列表（用于 keep-alive） */
  const cachedViews = ref<string[]>([])

  // ============================================================
  // Getters - 计算属性
  // ============================================================

  /** 当前标签页数量 */
  const tabsCount = computed(() => visitedViews.value.length)

  /** 固定标签页列表 */
  const affixViews = computed(() => visitedViews.value.filter((tab) => tab.affix))

  /** 非固定标签页列表 */
  const closableViews = computed(() => visitedViews.value.filter((tab) => !tab.affix))

  // ============================================================
  // 内部方法
  // ============================================================

  /**
   * 从路由对象生成标签页项
   */
  const generateTagView = (route: RouteLocationNormalized): TagView => {
    return {
      path: route.path,
      name: route.name || 'unknown',
      title: (route.meta?.title as string) || (route.name as string) || '未命名',
      icon: route.meta?.icon as string,
      affix: (route.meta?.affix as boolean) || false,
      query: route.query as Record<string, any>,
      meta: route.meta as Record<string, any>,
      fullPath: route.fullPath
    }
  }

  // ============================================================
  // Actions - 操作
  // ============================================================

  /**
   * 添加标签页
   */
  const addVisitedView = (route: RouteLocationNormalized) => {
    // 跳过不需要标签页的路由
    if (route.meta?.noTab || route.meta?.hidden) return

    const tag = generateTagView(route)

    // 检查是否已存在
    const existingIndex = visitedViews.value.findIndex(
      (v) => v.path === tag.path || v.fullPath === tag.fullPath
    )

    if (existingIndex !== -1) {
      // 更新已存在的标签页
      visitedViews.value[existingIndex] = tag
    } else {
      // 添加新标签页
      visitedViews.value.push(tag)
    }

    // 如果路由需要缓存，添加到缓存列表
    if (route.meta?.keepAlive && route.name) {
      addCachedView(route.name as string)
    }
  }

  /**
   * 删除标签页
   */
  const delVisitedView = (view: TagView) => {
    const index = visitedViews.value.findIndex((v) => v.path === view.path)

    if (index === -1) return

    // 不能删除固定标签页
    if (view.affix) return

    // 移除缓存
    if (view.name) {
      removeCachedView(view.name as string)
    }

    visitedViews.value.splice(index, 1)

    // 如果删除的是当前激活的标签页，跳转到最后一个标签页
    if (view.path === router.currentRoute.value.path) {
      const latestView = visitedViews.value[visitedViews.value.length - 1]
      if (latestView) {
        router.push(latestView.fullPath || latestView.path)
      } else {
        // 没有标签页了，跳转到首页
        router.push('/')
      }
    }
  }

  /**
   * 删除当前标签页外的其他标签页
   */
  const delOthersVisitedViews = (view: TagView) => {
    visitedViews.value = visitedViews.value.filter(
      (v) => v.affix || v.path === view.path
    )

    // 清理缓存
    cachedViews.value = cachedViews.value.filter(
      (name) => visitedViews.value.some((v) => v.name === name)
    )
  }

  /**
   * 删除所有非固定标签页
   */
  const delAllVisitedViews = () => {
    visitedViews.value = visitedViews.value.filter((v) => v.affix)
    cachedViews.value = []

    // 跳转到第一个固定标签页或首页
    const firstAffix = affixViews.value[0]
    if (firstAffix) {
      router.push(firstAffix.fullPath || firstAffix.path)
    } else {
      router.push('/')
    }
  }

  /**
   * 添加缓存视图
   */
  const addCachedView = (name: string) => {
    if (!cachedViews.value.includes(name)) {
      cachedViews.value.push(name)
    }
  }

  /**
   * 删除缓存视图
   */
  const removeCachedView = (name: string) => {
    const index = cachedViews.value.indexOf(name)
    if (index !== -1) {
      cachedViews.value.splice(index, 1)
    }
  }

  /**
   * 更新标签页标题
   */
  const updateVisitedView = (route: RouteLocationNormalized) => {
    const index = visitedViews.value.findIndex((v) => v.path === route.path)
    if (index !== -1) {
      visitedViews.value[index] = generateTagView(route)
    }
  }

   const closeTabsOnSide = async (tabPath: string, type: 'left' | 'right')=> {
      // const currentIndex = this.tabsMenuList.findIndex((item) => item.path === tabPath)
      // if (currentIndex !== -1) {
      //   const range =
      //     type === 'left' ? [0, currentIndex] : [currentIndex + 1, this.tabsMenuList.length]
      //   this.tabsMenuList = this.tabsMenuList.filter((item, index) => {
      //     return index < range[0] || index >= range[1] || !item.close
      //   })
      // }
      // // keepAlive
      // const keepAliveList = this.tabsMenuList.filter((item) => item.isKeepAlive)
      // keepAliveStore.setKeepAliveNames(keepAliveList.map((item) => item.path))
    }

  /**
   * 根据路径获取标签页
   */
  const getVisitedViewByPath = (path: string): TagView | undefined => {
    return visitedViews.value.find((v) => v.path === path)
  }

  // ============================================================
  // 导出
  // ============================================================

  return {
    // State
    visitedViews,
    cachedViews,

    // Getters
    tabsCount,
    affixViews,
    closableViews,

    // Actions
    addVisitedView,
    delVisitedView,
    delOthersVisitedViews,
    delAllVisitedViews,
    updateVisitedView,
    getVisitedViewByPath,
    closeTabsOnSide
  }
})