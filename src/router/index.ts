import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory } from 'vue-router'

import Layout from '@/layout/index.vue'
import { getRouteCacheName } from '@/stores/tags-view'

import { createRouteView } from './route-view'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    icon?: string
    hidden?: boolean
    alwaysShow?: boolean
    externalLink?: string
    sidebarIcon?: boolean
  }
}

export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    meta: { hidden: true, title: 'Login' },
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: createRouteView(
          getRouteCacheName('/dashboard'),
          '/dashboard',
          () => import('@/views/dashboard/index.vue'),
        ),
        meta: { title: 'Dashboard', icon: 'dashboard' },
      },
    ],
  },
  {
    path: '/example',
    component: Layout,
    redirect: '/example/table',
    name: 'Example',
    meta: { title: 'Example', icon: 'example', alwaysShow: true },
    children: [
      {
        path: 'table',
        name: 'Table',
        component: createRouteView(
          getRouteCacheName('/example/table'),
          '/example/table',
          () => import('@/views/example/table.vue'),
        ),
        meta: { title: 'Table', icon: 'table' },
      },
      {
        path: 'tree',
        name: 'Tree',
        component: createRouteView(
          getRouteCacheName('/example/tree'),
          '/example/tree',
          () => import('@/views/example/tree.vue'),
        ),
        meta: { title: 'Tree', icon: 'tree' },
      },
    ],
  },
  {
    path: '/form',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'Form',
        component: createRouteView(getRouteCacheName('/form/index'), '/form/index', () => import('@/views/form/index.vue')),
        meta: { title: 'Form', icon: 'form' },
      },
    ],
  },
  {
    path: '/nested',
    component: Layout,
    redirect: '/nested/menu1/menu1-1',
    name: 'Nested',
    meta: { title: 'Nested', icon: 'nested', alwaysShow: true },
    children: [
      {
        path: 'menu1',
        name: 'Menu1',
        component: createRouteView(getRouteCacheName('/nested/menu1'), '/nested/menu1', () => import('@/views/nested/parent.vue')),
        redirect: '/nested/menu1/menu1-1',
        meta: { title: 'Menu1' },
        children: [
          {
            path: 'menu1-1',
            name: 'Menu1-1',
            component: createRouteView(
              getRouteCacheName('/nested/menu1/menu1-1'),
              '/nested/menu1/menu1-1',
              () => import('@/views/nested/menu.vue'),
            ),
            meta: { title: 'Menu1-1' },
          },
          {
            path: 'menu1-2',
            name: 'Menu1-2',
            component: createRouteView(
              getRouteCacheName('/nested/menu1/menu1-2'),
              '/nested/menu1/menu1-2',
              () => import('@/views/nested/parent.vue'),
            ),
            redirect: '/nested/menu1/menu1-2/menu1-2-1',
            meta: { title: 'Menu1-2', alwaysShow: true },
            children: [
              {
                path: 'menu1-2-1',
                name: 'Menu1-2-1',
                component: createRouteView(
                  getRouteCacheName('/nested/menu1/menu1-2/menu1-2-1'),
                  '/nested/menu1/menu1-2/menu1-2-1',
                  () => import('@/views/nested/menu.vue'),
                ),
                meta: { title: 'Menu1-2-1' },
              },
              {
                path: 'menu1-2-2',
                name: 'Menu1-2-2',
                component: createRouteView(
                  getRouteCacheName('/nested/menu1/menu1-2/menu1-2-2'),
                  '/nested/menu1/menu1-2/menu1-2-2',
                  () => import('@/views/nested/menu.vue'),
                ),
                meta: { title: 'Menu1-2-2' },
              },
            ],
          },
          {
            path: 'menu1-3',
            name: 'Menu1-3',
            component: createRouteView(
              getRouteCacheName('/nested/menu1/menu1-3'),
              '/nested/menu1/menu1-3',
              () => import('@/views/nested/menu.vue'),
            ),
            meta: { title: 'Menu1-3' },
          },
        ],
      },
      {
        path: 'menu2',
        name: 'Menu2',
        component: createRouteView(getRouteCacheName('/nested/menu2'), '/nested/menu2', () => import('@/views/nested/menu.vue')),
        meta: { title: 'Menu2' },
      },
    ],
  },
  {
    path: '/external-link',
    component: Layout,
    children: [
      {
        path: 'index',
        name: 'ExternalLink',
        component: createRouteView(
          getRouteCacheName('/external-link/index'),
          '/external-link/index',
          () => import('@/views/external-link.vue'),
        ),
        meta: {
          title: 'External Link',
          icon: 'link',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/not-found.vue'),
    meta: { hidden: true, title: '404' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: constantRoutes,
})

export default router
