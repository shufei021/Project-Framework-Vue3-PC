<script setup lang="ts">
import { Back, Close, Grid, RefreshRight, Right } from '@element-plus/icons-vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { DASHBOARD_PATH, useTagsViewStore, type ViewTag } from '@/stores/tags-view'

const route = useRoute()
const router = useRouter()
const tagsViewStore = useTagsViewStore()

const visitedViews = computed(() => tagsViewStore.visitedViews)
const contextMenuVisible = ref(false)
const contextMenuTarget = ref<ViewTag>()
const contextMenuRef = ref<HTMLElement>()
const contextMenuSource = ref<'tag' | 'grid'>('tag')
let gridMenuTimer: ReturnType<typeof window.setTimeout> | undefined
const contextMenuStyle = ref({
  left: '0px',
  top: '0px',
})
const activeTab = computed({
  get: () => route.path,
  set: (path: string) => {
    navigateToTag(path)
  },
})

function currentTitle() {
  return typeof route.meta.title === 'string' ? route.meta.title : route.name?.toString() || route.path
}

function addCurrentView() {
  if (route.meta.hidden) {
    return
  }
  tagsViewStore.addView({
    path: route.path,
    fullPath: route.fullPath,
    title: route.path === DASHBOARD_PATH ? '首页' : currentTitle(),
  })
}

function isActive(tag: ViewTag) {
  return tag.path === route.path
}

function closeContextMenu() {
  if (gridMenuTimer) {
    window.clearTimeout(gridMenuTimer)
    gridMenuTimer = undefined
  }
  contextMenuVisible.value = false
}

async function openContextMenu(event: MouseEvent, tag: ViewTag) {
  contextMenuSource.value = 'tag'
  contextMenuTarget.value = tag
  contextMenuStyle.value = {
    left: `${event.clientX}px`,
    top: `${event.clientY}px`,
  }
  contextMenuVisible.value = true

  await nextTick()

  const menu = contextMenuRef.value

  if (!menu) {
    return
  }

  const rect = menu.getBoundingClientRect()
  contextMenuStyle.value = {
    left: `${Math.min(event.clientX, window.innerWidth - rect.width - 8)}px`,
    top: `${Math.min(event.clientY, window.innerHeight - rect.height - 8)}px`,
  }
}

async function openGridContextMenu(event: MouseEvent) {
  if (gridMenuTimer) {
    window.clearTimeout(gridMenuTimer)
    gridMenuTimer = undefined
  }

  const currentTag = visitedViews.value.find((tag) => tag.path === route.path) || visitedViews.value[0]
  const trigger = event.currentTarget as HTMLElement
  const rect = trigger.getBoundingClientRect()

  contextMenuSource.value = 'grid'
  contextMenuTarget.value = currentTag
  contextMenuStyle.value = {
    left: `${rect.right}px`,
    top: `${rect.bottom}px`,
  }
  contextMenuVisible.value = true

  await nextTick()

  const menu = contextMenuRef.value

  if (!menu) {
    return
  }

  const menuRect = menu.getBoundingClientRect()
  contextMenuStyle.value = {
    left: `${Math.min(rect.right - menuRect.width, window.innerWidth - menuRect.width - 8)}px`,
    top: `${Math.min(rect.bottom, window.innerHeight - menuRect.height - 8)}px`,
  }
}

function delayCloseGridContextMenu() {
  if (contextMenuSource.value !== 'grid') {
    return
  }

  gridMenuTimer = window.setTimeout(() => {
    closeContextMenu()
  }, 120)
}

function keepGridContextMenu() {
  if (gridMenuTimer) {
    window.clearTimeout(gridMenuTimer)
    gridMenuTimer = undefined
  }
}

function closeGridContextMenu() {
  if (contextMenuSource.value === 'grid') {
    closeContextMenu()
  }
}

function openContextMenuFromTabs(event: MouseEvent) {
  const tabItem = (event.target as HTMLElement).closest('.el-tabs__item')
  const label = tabItem?.querySelector<HTMLElement>('.tags-view-label')
  const path = label?.dataset.tagPath
  const target = visitedViews.value.find((tag) => tag.path === path)

  if (target) {
    openContextMenu(event, target)
  }
}

function openTagContextMenu(event: MouseEvent, tag: ViewTag) {
  event.preventDefault()
  event.stopPropagation()
  openContextMenu(event, tag)
}

function stopNativeContextMenu(event: MouseEvent) {
  event.preventDefault()
  event.stopPropagation()
}

async function navigateToTag(path: string) {
  const target = visitedViews.value.find((tag) => tag.path === path)

  if (target && target.path !== route.path) {
    await router.push(target.fullPath)
  }
}

async function refreshTag() {
  if (!contextMenuTarget.value) {
    return
  }

  const target = contextMenuTarget.value

  if (target.path !== route.path) {
    await router.push(target.fullPath)
  }

  closeContextMenu()
  await tagsViewStore.refreshView(target.path)
}

async function closeTag(tag: ViewTag) {
  if (tag.path === DASHBOARD_PATH) {
    return
  }

  const active = isActive(tag)
  tagsViewStore.delView(tag.path)

  if (active) {
    const latestView = visitedViews.value[visitedViews.value.length - 1]
    await router.push(latestView?.fullPath || DASHBOARD_PATH)
  }
}

async function pushFallbackAfterBatch(target: ViewTag) {
  if (!visitedViews.value.some((tag) => tag.path === route.path)) {
    await router.push(target.fullPath)
  }
}

async function closeTagByPath(path: string) {
  const target = visitedViews.value.find((tag) => tag.path === path)

  if (target) {
    await closeTag(target)
  }
}

async function closeOtherTags() {
  if (!contextMenuTarget.value) {
    return
  }

  const target = contextMenuTarget.value
  tagsViewStore.delOthers(target.path)
  closeContextMenu()
  await pushFallbackAfterBatch(target)
}

async function closeLeftTags() {
  if (!contextMenuTarget.value) {
    return
  }

  const target = contextMenuTarget.value
  tagsViewStore.delLeft(target.path)
  closeContextMenu()
  await pushFallbackAfterBatch(target)
}

async function closeRightTags() {
  if (!contextMenuTarget.value) {
    return
  }

  const target = contextMenuTarget.value
  tagsViewStore.delRight(target.path)
  closeContextMenu()
  await pushFallbackAfterBatch(target)
}

async function closeAllTags() {
  tagsViewStore.delAll()
  closeContextMenu()
  await router.push(DASHBOARD_PATH)
}

watch(() => route.fullPath, addCurrentView, { immediate: true })

onMounted(() => {
  window.addEventListener('click', closeContextMenu)
  window.addEventListener('scroll', closeContextMenu, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', closeContextMenu)
  window.removeEventListener('scroll', closeContextMenu, true)
})
</script>

<template>
  <div class="tags-view-container">
    <el-tabs
      v-model="activeTab"
      class="tags-view-tabs"
      type="card"
      @tab-remove="closeTagByPath"
      @contextmenu.capture="openContextMenuFromTabs"
    >
      <el-tab-pane
        v-for="tag in visitedViews"
        :key="tag.path"
        :name="tag.path"
        :closable="tag.path !== DASHBOARD_PATH"
      >
        <template #label>
          <span
            class="tags-view-label"
            :class="{ 'is-active': isActive(tag) }"
            :data-tag-path="tag.path"
            @contextmenu="openTagContextMenu($event, tag)"
          >
            {{ tag.title }}
          </span>
        </template>
      </el-tab-pane>
    </el-tabs>

    <button
      class="tags-view-grid"
      type="button"
      aria-label="Tags menu"
      @mouseenter="openGridContextMenu"
      @mouseleave="delayCloseGridContextMenu"
    >
      <el-icon><Grid /></el-icon>
    </button>

    <ul
      v-show="contextMenuVisible"
      ref="contextMenuRef"
      class="tags-view-contextmenu"
      :style="contextMenuStyle"
      @click.stop
      @contextmenu="stopNativeContextMenu"
      @mouseenter="keepGridContextMenu"
      @mouseleave="closeGridContextMenu"
    >
      <li>
        <button type="button" @click="refreshTag">
          <el-icon><RefreshRight /></el-icon>
          <span>刷新</span>
        </button>
      </li>
      <li>
        <button type="button" @click="closeOtherTags">
          <el-icon><Close /></el-icon>
          <span>关闭其他</span>
        </button>
      </li>
      <li>
        <button type="button" @click="closeLeftTags">
          <el-icon><Back /></el-icon>
          <span>关闭左侧</span>
        </button>
      </li>
      <li>
        <button type="button" @click="closeRightTags">
          <el-icon><Right /></el-icon>
          <span>关闭右侧</span>
        </button>
      </li>
      <li>
        <button type="button" @click="closeAllTags">
          <el-icon><Close /></el-icon>
          <span>关闭全部</span>
        </button>
      </li>
    </ul>
  </div>
</template>
