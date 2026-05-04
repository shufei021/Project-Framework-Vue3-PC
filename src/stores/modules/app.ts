/**
 * 应用全局状态管理
 * 管理侧边栏、主题、设备类型、全局配置等应用级别状态
 */
import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'

// ============================================================
// 类型定义
// ============================================================

/** 侧边栏状态 */
export interface SidebarState {
  /** 是否展开 */
  opened: boolean
  /** 是否无动画切换 */
  withoutAnimation: boolean
}

/** 设备类型 */
export type DeviceType = 'desktop' | 'tablet' | 'mobile'

/** 主题模式 */
export type ThemeMode = 'light' | 'dark'

/** 布局模式 */
export type LayoutMode = 'side' | 'top' | 'mix'

/** 全局尺寸 */
export type SizeType = 'large' | 'default' | 'small'

/** 应用配置 */
export interface AppConfig {
  /** 布局模式 */
  layout: LayoutMode
  /** 是否固定顶部导航 */
  fixedHeader: boolean
  /** 是否显示标签页 */
  showTagsView: boolean
  /** 是否显示侧边栏 Logo */
  showSidebarLogo: boolean
  /** 是否固定侧边栏 */
  fixedSidebar: boolean
  /** 全局组件尺寸 */
  size: SizeType
  /** 主题色 */
  primaryColor: string
}

// ============================================================
// Store 定义
// ============================================================

export const useAppStore = defineStore(
  'app',
  () => {
    // ============================================================
    // State - 状态
    // ============================================================

    /** 侧边栏状态 */
    const sidebar = reactive<SidebarState>({
      opened: true,
      withoutAnimation: false
    })

    /** 当前设备类型 */
    const device = ref<DeviceType>('desktop')

    /** 主题模式 */
    const theme = ref<ThemeMode>('light')

    /** 应用配置 */
    const config = reactive<AppConfig>({
      layout: 'side',
      fixedHeader: true,
      showTagsView: true,
      showSidebarLogo: true,
      fixedSidebar: true,
      size: 'default',
      primaryColor: '#409EFF'
    })

    /** 全局加载状态 */
    const globalLoading = ref(false)

    /** 全局 loading 文案 */
    const loadingText = ref('加载中...')

    /** 当前路由是否正在切换 */
    const isRouteChanging = ref(false)

    /** 窗口尺寸 */
    const windowSize = reactive({
      width: window.innerWidth,
      height: window.innerHeight
    })

    // ============================================================
    // Getters - 计算属性
    // ============================================================

    /** 侧边栏宽度 */
    const sidebarWidth = computed(() => {
      if (device.value === 'mobile') return '0px'
      return sidebar.opened ? '220px' : '64px'
    })

    /** 侧边栏是否折叠（取反 opened，方便使用） */
    const isCollapse = computed(() => !sidebar.opened)

    /** 是否是移动端 */
    const isMobile = computed(() => device.value === 'mobile')

    /** 是否是桌面端 */
    const isDesktop = computed(() => device.value === 'desktop')

    /** 是否是暗色模式 */
    const isDark = computed(() => theme.value === 'dark')

    /** CSS 变量对象（可直接绑定到 style） */
    const cssVariables = computed(() => ({
      '--sidebar-width': sidebarWidth.value,
      '--navbar-height': '56px',
      '--tags-view-height': config.showTagsView ? '36px' : '0px'
    }))

    // ============================================================
    // Actions - 操作
    // ============================================================

    /**
     * 切换侧边栏展开/折叠
     */
    const toggleSidebar = (withoutAnimation = false) => {
      sidebar.opened = !sidebar.opened
      sidebar.withoutAnimation = withoutAnimation

      // 移动端不持久化侧边栏状态（由设备检测决定）
      if (device.value === 'mobile') {
        sidebar.withoutAnimation = true
      }
    }

    /**
     * 展开侧边栏
     */
    const openSidebar = (withoutAnimation = false) => {
      sidebar.opened = true
      sidebar.withoutAnimation = withoutAnimation
    }

    /**
     * 折叠侧边栏
     */
    const closeSidebar = (withoutAnimation = false) => {
      sidebar.opened = false
      sidebar.withoutAnimation = withoutAnimation
    }

    /**
     * 切换主题（亮色/暗色）
     */
    const toggleTheme = () => {
      theme.value = theme.value === 'light' ? 'dark' : 'light'
    }

    /**
     * 设置主题
     */
    const setTheme = (mode: ThemeMode) => {
      theme.value = mode
    }

    /**
     * 设置设备类型
     */
    const setDevice = (type: DeviceType) => {
      device.value = type

      // 移动端自动折叠侧边栏
      if (type === 'mobile') {
        closeSidebar(true)
      } else {
        openSidebar()
      }
    }

    /**
     * 检测并设置设备类型（根据窗口宽度）
     */
    const detectDevice = () => {
      const width = window.innerWidth

      if (width < 768) {
        setDevice('mobile')
      } else if (width < 992) {
        setDevice('tablet')
      } else {
        setDevice('desktop')
      }
    }

    /**
     * 更新窗口尺寸
     */
    const updateWindowSize = () => {
      windowSize.width = window.innerWidth
      windowSize.height = window.innerHeight
      detectDevice()
    }

    /**
     * 设置全局加载状态
     */
    const setGlobalLoading = (loading: boolean, text?: string) => {
      globalLoading.value = loading
      if (text) {
        loadingText.value = text
      }
    }

    /**
     * 设置路由切换状态
     */
    const setRouteChanging = (changing: boolean) => {
      isRouteChanging.value = changing
    }

    /**
     * 更新配置
     */
    const updateConfig = (newConfig: Partial<AppConfig>) => {
      Object.assign(config, newConfig)
    }

    /**
     * 设置全局组件尺寸
     */
    const setSize = (size: SizeType) => {
      config.size = size
    }

    /**
     * 设置主题色
     */
    const setPrimaryColor = (color: string) => {
      config.primaryColor = color
    }

    /**
     * 切换标签页显示
     */
    const toggleTagsView = () => {
      config.showTagsView = !config.showTagsView
    }

    /**
     * 切换固定顶部导航
     */
    const toggleFixedHeader = () => {
      config.fixedHeader = !config.fixedHeader
    }

    /**
     * 重置配置为默认值
     */
    const resetConfig = () => {
      Object.assign(config, {
        layout: 'side' as LayoutMode,
        fixedHeader: true,
        showTagsView: true,
        showSidebarLogo: true,
        fixedSidebar: true,
        size: 'default' as SizeType,
        primaryColor: '#409EFF'
      })
    }

    // ============================================================
    // 导出
    // ============================================================

    return {
      // State
      sidebar,
      device,
      theme,
      config,
      globalLoading,
      loadingText,
      isRouteChanging,
      windowSize,

      // Getters
      sidebarWidth,
      isCollapse,
      isMobile,
      isDesktop,
      isDark,
      cssVariables,

      // Actions
      toggleSidebar,
      openSidebar,
      closeSidebar,
      toggleTheme,
      setTheme,
      setDevice,
      detectDevice,
      updateWindowSize,
      setGlobalLoading,
      setRouteChanging,
      updateConfig,
      setSize,
      setPrimaryColor,
      toggleTagsView,
      toggleFixedHeader,
      resetConfig
    }
  },
  {
    // 持久化配置
    persist: {
      key: 'app-store',
      storage: localStorage,
      // 只持久化这些字段
      paths: [
        'sidebar.opened',
        'theme',
        'config.layout',
        'config.showTagsView',
        'config.fixedHeader',
        'config.showSidebarLogo',
        'config.fixedSidebar',
        'config.size',
        'config.primaryColor'
      ]
    }
  }
)