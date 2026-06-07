import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const DESKTOP_MIN_WIDTH = 992

export const useAppStore = defineStore('app', () => {
  const isDesktop = typeof window === 'undefined' || window.innerWidth >= DESKTOP_MIN_WIDTH
  const sidebarOpened = ref(isDesktop)
  const device = ref<'desktop' | 'mobile'>(isDesktop ? 'desktop' : 'mobile')

  const sidebarClass = computed(() => (sidebarOpened.value ? 'open-sidebar' : 'hide-sidebar'))

  function toggleSidebar() {
    sidebarOpened.value = !sidebarOpened.value
  }

  function closeSidebar() {
    sidebarOpened.value = false
  }

  function openSidebar() {
    sidebarOpened.value = true
  }

  function setDevice(nextDevice: 'desktop' | 'mobile') {
    device.value = nextDevice
  }

  return {
    sidebarOpened,
    sidebarClass,
    device,
    toggleSidebar,
    closeSidebar,
    openSidebar,
    setDevice,
  }
})
