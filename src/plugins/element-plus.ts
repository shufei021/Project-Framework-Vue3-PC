/**
 * Element Plus 插件配置
 * 
 * 按需引入 Element Plus 组件、图标、主题、语言等
 */
import type { App } from 'vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import en from 'element-plus/dist/locale/en.mjs'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

// ============================================================
// 样式导入
// ============================================================

// Element Plus 基础样式（已在 main.ts 中全局导入）
// import 'element-plus/dist/index.css'
// import 'element-plus/theme-chalk/dark/css-vars.css'

// ============================================================
// 语言包映射
// ============================================================

const locales: Record<string, any> = {
  'zh-CN': zhCn,
  'zh': zhCn,
  'en': en,
  'en-US': en
}

/**
 * 获取 Element Plus 语言包
 */
export function getElementLocale(locale: string = 'zh-CN') {
  return locales[locale] || zhCn
}

// ============================================================
// 全局配置
// ============================================================

/** Element Plus 全局配置 */
export const elementConfig = {
  // 默认语言
  locale: zhCn,
  // 全局尺寸
  size: 'default' as const,
  // 层级
  zIndex: 2000,
  // 命名空间
  namespace: 'el',
  // 按钮自动在两个中文字符间插入空格
  button: {
    autoInsertSpace: true
  },
  // 消息提示配置
  message: {
    max: 3,
    grouping: true,
    duration: 3000
  }
}

// ============================================================
// 注册 Element Plus
// ============================================================

export function setupElementPlus(app: App) {
  // 1. 安装 Element Plus
  app.use(ElementPlus, elementConfig)

  // 2. 注册所有图标为全局组件（按需）
  registerIcons(app)

  // 3. 设置全局属性
  app.config.globalProperties.$ELEMENT = {
    size: elementConfig.size,
    zIndex: elementConfig.zIndex
  }

  console.log('✅ Element Plus 已安装')
}

// ============================================================
// 图标注册
// ============================================================

/**
 * 注册 Element Plus 图标
 * 
 * 可以选择全量注册或按需注册
 * 全量注册：方便使用，但会增加打包体积（推荐开发/小型项目）
 * 按需注册：需要手动注册常用图标（推荐生产环境）
 */
function registerIcons(app: App) {
  // === 方式1：全量注册（开发推荐） ===
  // 将所有图标注册为全局组件，可直接在模板中使用
  // for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  //   app.component(key, component)
  // }

  // === 方式2：按需注册（生产推荐） ===
  // 只注册常用的图标，减少打包体积
  const commonIcons = [
    'ArrowLeft',
    'ArrowRight',
    'ArrowDown',
    'ArrowUp',
    'Search',
    'Refresh',
    'Delete',
    'Edit',
    'Plus',
    'Minus',
    'Close',
    'Check',
    'Upload',
    'Download',
    'Setting',
    'User',
    'UserFilled',
    'HomeFilled',
    'Menu',
    'Fold',
    'Expand',
    'FullScreen',
    'Bell',
    'Message',
    'Warning',
    'QuestionFilled',
    'CircleCheck',
    'CircleClose',
    'InfoFilled',
    'Odometer',
    'Monitor',
    'DataAnalysis',
    'Document',
    'Folder',
    'FolderOpened',
    'Collection',
    'CollectionTag',
    'Files',
    'Grid',
    'List',
    'Link',
    'Filter',
    'Sort',
    'Rank',
    'Operation',
    'Lock',
    'Unlock',
    'Key',
    'View',
    'Hide',
    'Picture',
    'PictureFilled',
    'VideoCamera',
    'Calendar',
    'Timer',
    'ChatDotRound',
    'Postcard',
    'Notebook',
    'Tools',
    'Notification',
    'OfficeBuilding',
    'Star',
    'StarFilled',
    'More',
    'MoreFilled',
    'DArrowLeft',
    'DArrowRight'
  ] as const

  commonIcons.forEach((iconName) => {
    const component = ElementPlusIconsVue[iconName]
    if (component) {
      app.component(iconName, component)
    }
  })

  console.log(`✅ Element Plus 图标已注册 (${commonIcons.length}个常用图标)`)
}

// ============================================================
// 动态语言切换
// ============================================================

/**
 * 切换 Element Plus 语言
 */
export function setElementLocale(locale: string) {
  const lang = getElementLocale(locale)
  // 更新全局配置
  ;(elementConfig as any).locale = lang

  // 通过事件总线通知所有组件更新语言
  // Element Plus 内部会监听 locale 变化自动更新
}

// ============================================================
// 主题色设置
// ============================================================

/**
 * 动态设置 Element Plus 主题色
 * 
 * @param color 主色调，如 '#409EFF'
 * @description 通过替换 CSS 变量实现动态换肤
 */
export function setElementPrimaryColor(color: string) {
  // 浅色
  const light = {
    '--el-color-primary': color,
    '--el-color-primary-light-3': mixColor(color, '#ffffff', 0.3),
    '--el-color-primary-light-5': mixColor(color, '#ffffff', 0.5),
    '--el-color-primary-light-7': mixColor(color, '#ffffff', 0.7),
    '--el-color-primary-light-8': mixColor(color, '#ffffff', 0.8),
    '--el-color-primary-light-9': mixColor(color, '#ffffff', 0.9),
    '--el-color-primary-dark-2': mixColor(color, '#000000', 0.2)
  }

  // 设置 CSS 变量到根元素
  const root = document.documentElement
  Object.entries(light).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
}

/**
 * 颜色混合工具函数
 */
function mixColor(color1: string, color2: string, weight: number) {
  weight = Math.max(0, Math.min(1, weight))
  
  // 将颜色转为 RGB
  const hexToRgb = (hex: string): number[] => {
    hex = hex.replace('#', '')
    if (hex.length === 3) {
      hex = hex.split('').map(c => c + c).join('')
    }
    return [
      parseInt(hex.substring(0, 2), 16),
      parseInt(hex.substring(2, 4), 16),
      parseInt(hex.substring(4, 6), 16)
    ]
  }

  const rgb1 = hexToRgb(color1)
  const rgb2 = hexToRgb(color2)

  const mix = rgb1.map((c, i) => 
    Math.round(c * (1 - weight) + rgb2[i] * weight)
  )

  return `rgb(${mix.join(', ')})`
}

// ============================================================
// 组件全局属性扩展
// ============================================================

/**
 * 扩展 Element Plus 消息提示
 * 
 * 自定义消息样式、位置等
 */
export function setupMessageConfig() {
  // ElMessage 全局配置
  // ElMessage 是命令式调用，在组件内通过 import 引入即可
  // 这里提供统一的配置函数
  return {
    success: (message: string) => ElMessage.success(message),
    error: (message: string) => ElMessage.error(message),
    warning: (message: string) => ElMessage.warning(message),
    info: (message: string) => ElMessage.info(message)
  }
}