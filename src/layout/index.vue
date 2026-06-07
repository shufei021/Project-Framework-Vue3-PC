<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

import { DESKTOP_MIN_WIDTH, useAppStore } from '@/stores/app'

import AppMain from './components/AppMain.vue'
import Navbar from './components/Navbar.vue'
import Sidebar from './components/Sidebar.vue'
import TagsView from './components/TagsView.vue'

const appStore = useAppStore()

function resizeHandler() {
  if (window.innerWidth < DESKTOP_MIN_WIDTH) {
    appStore.setDevice('mobile')
    appStore.closeSidebar()
  } else {
    appStore.setDevice('desktop')
    appStore.openSidebar()
  }
}

onMounted(() => {
  resizeHandler()
  window.addEventListener('resize', resizeHandler)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeHandler)
})
</script>

<template>
  <div class="app-wrapper" :class="[appStore.sidebarClass, appStore.device]">
    <Sidebar />
    <div v-if="appStore.device === 'mobile' && appStore.sidebarOpened" class="drawer-bg" @click="appStore.closeSidebar" />
    <div class="main-container">
      <Navbar />
      <TagsView />
      <AppMain />
    </div>
  </div>
</template>
