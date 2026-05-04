import { createRouter, createWebHistory, RouteRecordRaw, Router } from 'vue-router'
import { setupRouterGuards } from './guards'
import { constantRoutes, dynamicRoutes } from './routes'

// 公共路由
export { constantRoutes, dynamicRoutes }

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_PUBLIC_PATH),
  routes: [...dynamicRoutes,...constantRoutes ],
  scrollBehavior: () => ({ top: 0 })
})

// 路由守卫
setupRouterGuards(router)

/**
 * 重置路由
 * 移除所有动态添加的路由，恢复到初始状态
 */
export function resetRouter(): Router {
  const newRouter = createRouter({
    history: createWebHistory(import.meta.env.VITE_PUBLIC_PATH),
    routes: [...constantRoutes],
    scrollBehavior: () => ({ top: 0 })
  })
  return newRouter
}

export default router