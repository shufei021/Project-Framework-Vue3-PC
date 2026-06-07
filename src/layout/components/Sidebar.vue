<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { constantRoutes } from '@/router'
import { useAppStore } from '@/stores/app'

import SidebarItem from './SidebarItem.vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const routes = computed(() => constantRoutes.filter((item) => !item.meta?.hidden))

function handleSelect(index: string) {
  if (/^https?:\/\//.test(index)) {
    window.open(index, '_blank', 'noopener,noreferrer')
    return
  }
  router.push(index)
}
</script>

<template>
  <aside class="sidebar-container">
    <div class="sidebar-logo">
      <div class="logo-mark">V3</div>
      <span v-if="appStore.sidebarOpened">Vue Admin</span>
    </div>

    <el-scrollbar>
      <el-menu
        :collapse="!appStore.sidebarOpened"
        :default-active="route.path"
        :collapse-transition="false"
        background-color="#1f2937"
        text-color="#cbd5e1"
        active-text-color="#ffffff"
        @select="handleSelect"
      >
        <SidebarItem v-for="item in routes" :key="item.path" :item="item" :base-path="item.path" />
      </el-menu>
    </el-scrollbar>
  </aside>
</template>
