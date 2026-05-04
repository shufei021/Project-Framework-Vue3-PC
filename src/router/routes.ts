/**
 * 路由配置文件
 * 包含静态路由和动态路由的定义
 */
import type { RouteRecordRaw } from 'vue-router'
import { config } from '@/config'
// ============================================================
// 静态路由（不需要权限即可访问）
// ============================================================
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login/index.vue'),
    meta: {
      title: '登录',
      hidden: true,
      noAuth: true
    }
  },
  {
    path: '/layout',
    redirect: config.app.homeUrl, // 重定向主页
    name: 'layout',
    component: () => import('@/layout/index.vue'),
    children: [
      // -----非全屏页面动态引入-----
    ]
  },
  
   // 错误页面
  {
    path: '/403',
    name: '403',
    component: () => import('@/views/Error/403.vue'),
    meta: {
      title: '403页面'
    }
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/Error/404.vue'),
    meta: {
      title: '404页面'
    }
  },
  {
    path: '/500',
    name: '500',
    component: () => import('@/views/Error/500.vue'),
    meta: {
      title: '500页面'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/Error/404.vue')
  }
]

// ============================================================
// 动态路由（需要权限）
// ============================================================
export const dynamicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    redirect: '/dashboard',
    meta: {
      title: '首页',
      icon: 'home',
      hidden: false
    },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/index.vue'),
        meta: {
          title: '仪表盘',
          icon: 'dashboard',
          roles: ['admin', 'user'],
          permissions: ['dashboard:view']
        }
      }
    ]
  }
]

// ============================================================
// 导出所有路由
// ============================================================
export const allRoutes = [...constantRoutes, ...dynamicRoutes]