import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export interface ViewTag {
  path: string
  fullPath: string
  title: string
}

export const DASHBOARD_PATH = '/dashboard'

const dashboardTag: ViewTag = {
  path: DASHBOARD_PATH,
  fullPath: DASHBOARD_PATH,
  title: '首页',
}

const storageKey = 'vue-admin-template-next:tags-view'

export function getRouteCacheName(path: string) {
  const normalizedPath = path === '/' ? 'root' : path.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/^_+|_+$/g, '') || 'root'
  return `route-cache-${normalizedPath}`
}

function getPathPrefixes(path: string) {
  const segments = path.split('/').filter(Boolean)

  if (!segments.length) {
    return ['/']
  }

  return segments.map((_, index) => `/${segments.slice(0, index + 1).join('/')}`)
}

function isViewTag(value: unknown): value is ViewTag {
  if (!value || typeof value !== 'object') {
    return false
  }

  const tag = value as ViewTag
  return typeof tag.path === 'string' && typeof tag.fullPath === 'string' && typeof tag.title === 'string'
}

function normalizeViews(views: ViewTag[]) {
  const normalizedViews = [{ ...dashboardTag }]

  views.forEach((view) => {
    if (view.path === dashboardTag.path) {
      return
    }

    const existingView = normalizedViews.find((item) => item.path === view.path)

    if (existingView) {
      existingView.fullPath = view.fullPath
      existingView.title = view.title
      return
    }

    normalizedViews.push({ ...view })
  })

  return normalizedViews
}

function getStoredViews() {
  if (typeof window === 'undefined') {
    return [{ ...dashboardTag }]
  }

  try {
    const storedViews = JSON.parse(window.localStorage.getItem(storageKey) || '[]')

    if (!Array.isArray(storedViews)) {
      return [{ ...dashboardTag }]
    }

    return normalizeViews(storedViews.filter(isViewTag))
  } catch {
    return [{ ...dashboardTag }]
  }
}

function setStoredViews(views: ViewTag[]) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(storageKey, JSON.stringify(views))
}

export const useTagsViewStore = defineStore('tagsView', () => {
  const visitedViews = ref<ViewTag[]>(getStoredViews())
  const refreshTokens = ref<Record<string, number>>({})
  const cachedViewNames = computed(() => {
    const cacheNames = new Set<string>()

    visitedViews.value.forEach((view) => {
      getPathPrefixes(view.path).forEach((path) => {
        cacheNames.add(getRouteCacheName(path))
      })
    })

    return [...cacheNames]
  })

  watch(
    visitedViews,
    (views) => {
      setStoredViews(views)
    },
    { deep: true },
  )

  function syncRefreshTokens() {
    const activePaths = new Set(visitedViews.value.map((view) => view.path))

    refreshTokens.value = Object.fromEntries(
      Object.entries(refreshTokens.value).filter(([path]) => activePaths.has(path)),
    )
  }

  function addView(view: ViewTag) {
    const existingView = visitedViews.value.find((item) => item.path === view.path)

    if (existingView) {
      existingView.fullPath = view.fullPath
      existingView.title = view.title
      return
    }

    visitedViews.value.push({ ...view })
  }

  function delView(path: string) {
    if (path === dashboardTag.path) {
      return
    }

    visitedViews.value = visitedViews.value.filter((item) => item.path !== path)
    syncRefreshTokens()
  }

  function delOthers(path: string) {
    visitedViews.value = visitedViews.value.filter((item) => item.path === dashboardTag.path || item.path === path)
    syncRefreshTokens()
  }

  function delLeft(path: string) {
    const targetIndex = visitedViews.value.findIndex((item) => item.path === path)

    if (targetIndex === -1) {
      return
    }

    visitedViews.value = visitedViews.value.filter((item, index) => item.path === dashboardTag.path || index >= targetIndex)
    syncRefreshTokens()
  }

  function delRight(path: string) {
    const targetIndex = visitedViews.value.findIndex((item) => item.path === path)

    if (targetIndex === -1) {
      return
    }

    visitedViews.value = visitedViews.value.filter((item, index) => item.path === dashboardTag.path || index <= targetIndex)
    syncRefreshTokens()
  }

  function delAll() {
    visitedViews.value = [{ ...dashboardTag }]
    syncRefreshTokens()
  }

  function refreshView(path: string) {
    refreshTokens.value = {
      ...refreshTokens.value,
      [path]: (refreshTokens.value[path] || 0) + 1,
    }
  }

  function refreshAllViews() {
    refreshTokens.value = Object.fromEntries(
      visitedViews.value.map((view) => [view.path, (refreshTokens.value[view.path] || 0) + 1]),
    )
  }

  function getViewKey(path: string) {
    return `${path}::${refreshTokens.value[path] || 0}`
  }

  return {
    visitedViews,
    cachedViewNames,
    addView,
    delView,
    delOthers,
    delLeft,
    delRight,
    delAll,
    refreshView,
    refreshAllViews,
    getViewKey,
  }
})
