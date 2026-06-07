<script setup lang="ts">
import { ArrowDown, FullScreen, Histogram, Notebook, RefreshRight, SwitchButton } from '@element-plus/icons-vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { RouteLocationMatched } from 'vue-router'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon/index.vue'
import { useAppStore } from '@/stores/app'
import { useTagsViewStore } from '@/stores/tags-view'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const tagsViewStore = useTagsViewStore()
const userStore = useUserStore()
const fullscreenActive = ref(false)

const breadcrumbs = computed(() => route.matched.filter((item) => item.meta.title && !item.meta.hidden))

function isLastBreadcrumb(index: number) {
  return index === breadcrumbs.value.length - 1
}

function handleBreadcrumbLink(item: RouteLocationMatched) {
  if (item.redirect && typeof item.redirect === 'string') {
    router.push(item.redirect)
    return
  }
  router.push(item.path)
}

async function logout() {
  userStore.logout()
  await router.push(`/login?redirect=${encodeURIComponent(route.fullPath)}`)
}

function openProfile() {
  router.push('/dashboard')
}

function openChangelog() {
  router.push('/example/table')
}

function openDataScreen() {
  router.push('/form/index')
}

function refreshCurrentView() {
  tagsViewStore.refreshView(route.path)
}

function refreshAllViews() {
  tagsViewStore.refreshAllViews()
}

async function toggleFullscreen() {
  if (typeof document === 'undefined') {
    return
  }

  if (document.fullscreenElement) {
    await document.exitFullscreen()
    fullscreenActive.value = false
    return
  }

  await document.documentElement.requestFullscreen()
  fullscreenActive.value = true
}

function syncFullscreenState() {
  fullscreenActive.value = typeof document !== 'undefined' && Boolean(document.fullscreenElement)
}

onMounted(() => {
  syncFullscreenState()
  document.addEventListener('fullscreenchange', syncFullscreenState)
})

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', syncFullscreenState)
})
</script>

<template>
  <header class="navbar">
    <button class="hamburger" type="button" aria-label="Toggle sidebar" @click="appStore.toggleSidebar">
      <AppIcon :name="appStore.sidebarOpened ? 'fold' : 'expand'" />
    </button>

    <el-breadcrumb separator="/" class="app-breadcrumb breadcrumb">
      <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="item.path">
        <span v-if="isLastBreadcrumb(index) || item.redirect === 'noRedirect'" class="no-redirect">
          {{ item.meta.title }}
        </span>
        <a v-else @click.prevent="handleBreadcrumbLink(item)">{{ item.meta.title }}</a>
      </el-breadcrumb-item>
    </el-breadcrumb>

    <div class="navbar-actions">
      <button
        class="navbar-action-button"
        type="button"
        :aria-label="fullscreenActive ? 'Exit fullscreen' : 'Enter fullscreen'"
        @click="toggleFullscreen"
      >
        <el-icon><FullScreen /></el-icon>
      </button>

      <el-dropdown  popper-class="navbar-refresh-dropdown">
        <button class="navbar-action-button" type="button" aria-label="Refresh page">
          <el-icon><RefreshRight /></el-icon>
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="refreshCurrentView">刷新当前</el-dropdown-item>
            <el-dropdown-item @click="refreshAllViews">刷新全部</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>

    <el-dropdown class="user-menu" trigger="hover" placement="bottom-end" popper-class="navbar-user-dropdown">
      <span class="user-entry">
        <el-avatar :src="userStore.avatar" :size="32" />
        <span>{{ userStore.displayName }}</span>
        <el-icon><ArrowDown /></el-icon>
      </span>
      <template #dropdown>
        <div class="navbar-user-panel">
          <button class="navbar-user-card" type="button" @click="openProfile">
            <el-avatar :src="userStore.avatar" :size="46" />
            <span class="navbar-user-meta">
              <strong>{{ userStore.displayName }}</strong>
              <small>个人中心</small>
            </span>
          </button>

          <div class="navbar-user-links">
            <button class="navbar-user-link" type="button" @click="openChangelog">
              <span class="navbar-user-link-main">
                <el-icon><Notebook /></el-icon>
                <span>更新日志</span>
              </span>
              <span class="navbar-user-badge">99+</span>
            </button>

            <button class="navbar-user-link" type="button" @click="openDataScreen">
              <span class="navbar-user-link-main">
                <el-icon><Histogram /></el-icon>
                <span>数据大屏</span>
              </span>
            </button>

            <button class="navbar-user-link" type="button" @click="logout">
              <span class="navbar-user-link-main">
                <el-icon><SwitchButton /></el-icon>
                <span>退出登录</span>
              </span>
            </button>
          </div>
        </div>
      </template>
    </el-dropdown>
  </header>
</template>
