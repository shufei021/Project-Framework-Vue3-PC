<script setup lang="ts">
import type { RouteRecordRaw } from 'vue-router'

import AppIcon from '@/components/AppIcon/index.vue'

const props = defineProps<{
  item: RouteRecordRaw
  basePath: string
  level?: number
}>()

function visibleChildren(item: RouteRecordRaw) {
  return (item.children || []).filter((child) => !child.meta?.hidden)
}

function resolvePath(parentPath: string, childPath: string) {
  if (/^https?:\/\//.test(childPath)) {
    return childPath
  }
  if (parentPath === '/') {
    return `/${childPath}`
  }
  return `${parentPath}/${childPath}`.replace(/\/+/g, '/')
}

function menuIndex(parentPath: string, child: RouteRecordRaw) {
  if (typeof child.meta?.externalLink === 'string') {
    return child.meta.externalLink
  }
  return resolvePath(parentPath, child.path)
}

function showSidebarIcon(route: RouteRecordRaw, level: number) {
  if (typeof route.meta?.sidebarIcon === 'boolean') {
    return route.meta.sidebarIcon
  }

  return level === 1
}

const children = visibleChildren(props.item)
const currentLevel = props.level ?? 1
</script>

<template>
  <el-menu-item v-if="children.length === 0" :index="basePath">
    <el-icon v-if="showSidebarIcon(item, currentLevel)"><AppIcon :name="item.meta?.icon" /></el-icon>
    <template #title>{{ item.meta?.title }}</template>
  </el-menu-item>

  <el-menu-item v-else-if="children.length === 1 && !item.meta?.alwaysShow" :index="menuIndex(basePath, children[0])">
    <el-icon v-if="showSidebarIcon(children[0], currentLevel)"><AppIcon :name="children[0].meta?.icon || item.meta?.icon" /></el-icon>
    <template #title>{{ children[0].meta?.title }}</template>
  </el-menu-item>

  <el-sub-menu v-else :index="basePath">
    <template #title>
      <el-icon v-if="showSidebarIcon(item, currentLevel)"><AppIcon :name="item.meta?.icon" /></el-icon>
      <span>{{ item.meta?.title }}</span>
    </template>

    <SidebarItem
      v-for="child in children"
      :key="child.path"
      :item="child"
      :base-path="menuIndex(basePath, child)"
      :level="currentLevel + 1"
    />
  </el-sub-menu>
</template>
