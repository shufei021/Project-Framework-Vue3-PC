<script setup lang="ts">
import type { RouteRecordRaw } from 'vue-router'

import AppIcon from '@/components/AppIcon/index.vue'

const props = defineProps<{
  item: RouteRecordRaw
  basePath: string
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

const children = visibleChildren(props.item)
</script>

<template>
  <el-menu-item v-if="children.length === 0" :index="basePath">
    <el-icon><AppIcon :name="item.meta?.icon" /></el-icon>
    <template #title>{{ item.meta?.title }}</template>
  </el-menu-item>

  <el-menu-item v-else-if="children.length === 1 && !item.meta?.alwaysShow" :index="menuIndex(basePath, children[0])">
    <el-icon><AppIcon :name="children[0].meta?.icon || item.meta?.icon" /></el-icon>
    <template #title>{{ children[0].meta?.title }}</template>
  </el-menu-item>

  <el-sub-menu v-else :index="basePath">
    <template #title>
      <el-icon><AppIcon :name="item.meta?.icon" /></el-icon>
      <span>{{ item.meta?.title }}</span>
    </template>

    <SidebarItem
      v-for="child in children"
      :key="child.path"
      :item="child"
      :base-path="menuIndex(basePath, child)"
    />
  </el-sub-menu>
</template>
