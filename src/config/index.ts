/**
 * 应用配置文件
 * 管理项目的全局配置项，包括应用信息、路由配置、API配置等
 */

// ============================================================
// 应用基础信息
// ============================================================
export const appConfig = {
  /** 应用名称 */
  title: 'Vue3 Admin',
  /** 应用版本 */
  version: '1.0.0',
  /** 应用描述 */
  description: 'Vue3 + TypeScript 企业级后台管理系统',
  /** 默认语言 */
  defaultLang: 'zh-CN' as const,
  /** 默认主题 */
  defaultTheme: 'light' as const,
  /** 版权信息 */
  copyright: `© ${new Date().getFullYear()} Vue3 Admin. All rights reserved.`,
  homeUrl: '/',
}
// 全局默认配置项

// // 首页地址（默认）
// export const HOME_URL: string = '/dashboard'

// // 登录页地址（默认）
// export const LOGIN_URL: string = '/login'

// // 默认主题颜色
// export const DEFAULT_PRIMARY: string = '#2254F4'

// ============================================================
// 路由配置
// ============================================================
export const routerConfig = {
  /** 路由模式：hash | history */
  mode: 'history' as const,
  /** 路由基础路径 */
  base: import.meta.env.VITE_PUBLIC_PATH || '/',
  /** 是否启用路由缓存 */
  enableCache: true,
  /** 路由切换动画 */
  transition: 'fade' as const
}

// ============================================================
// API 配置
// ============================================================
export const apiConfig = {
  /** API 基础地址 */
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  /** 请求超时时间（毫秒） */
  timeout: 30000,
  /** 是否携带凭证 */
  withCredentials: true,
  /** 响应状态码成功范围 */
  successCode: [200, 201, 204],
  /** 登录失效状态码 */
  invalidTokenCode: 401,
  /** 无权限状态码 */
  forbiddenCode: 403
}

// ============================================================
// 布局配置
// ============================================================
export const layoutConfig = {
  /** 默认布局模式: side | top | mix */
  defaultLayout: 'side' as const,
  /** 是否固定顶部导航 */
  fixedHeader: true,
  /** 是否显示标签页 */
  showTagsView: true,
  /** 是否显示侧边栏 Logo */
  showSidebarLogo: true,
  /** 是否固定侧边栏 */
  fixedSidebar: true,
  /** 全局组件尺寸: large | default | small */
  defaultSize: 'default' as const,
  /** 默认主题色 */
  primaryColor: '#409EFF'
}

// ============================================================
// 侧边栏配置
// ============================================================
export const sidebarConfig = {
  /** 默认展开状态 */
  defaultOpened: true,
  /** 侧边栏宽度（展开） */
  width: 220,
  /** 侧边栏宽度（折叠） */
  collapsedWidth: 64,
  /** 是否显示工具提示 */
  showTooltip: true,
  /** 工具提示延迟时间（毫秒） */
  tooltipDelay: 300
}

// ============================================================
// 标签页配置
// ============================================================
export const tagsViewConfig = {
  /** 是否启用标签页 */
  enabled: true,
  /** 最大标签页数量 */
  maxCount: 10,
  /** 是否可关闭 */
  closable: true,
  /** 是否显示图标 */
  showIcon: true
}

// ============================================================
// 缓存配置
// ============================================================
export const storageConfig = {
  /** LocalStorage 前缀 */
  localStoragePrefix: 'vue3_admin_',
  /** SessionStorage 前缀 */
  sessionStoragePrefix: 'vue3_admin_session_',
  /** Token 存储键名 */
  tokenKey: 'token',
  /** 用户信息存储键名 */
  userInfoKey: 'user_info',
  /** 主题存储键名 */
  themeKey: 'theme',
  /** 布局配置存储键名 */
  layoutKey: 'layout'
}

// ============================================================
// 消息提示配置
// ============================================================
export const messageConfig = {
  /** 最大显示数量 */
  maxCount: 3,
  /** 是否自动分组 */
  grouping: true,
  /** 默认持续时间（毫秒） */
  duration: 3000,
  /** 是否显示关闭按钮 */
  showClose: true
}

// ============================================================
// 日志配置
// ============================================================
export const loggerConfig = {
  /** 是否启用控制台日志 */
  enabled: true,
  /** 是否启用错误上报 */
  enableReport: import.meta.env.MODE === 'production',
  /** 日志级别: debug | info | warn | error */
  level: import.meta.env.MODE === 'production' ? 'warn' : 'debug' as const
}

// ============================================================
// Mock 配置
// ============================================================
export const mockConfig = {
  /** 是否启用 Mock */
  enabled: import.meta.env.VITE_USE_MOCK === 'true',
  /** Mock 基础路径 */
  baseUrl: '/mock',
  /** Mock 数据文件目录 */
  mockDir: 'src/mock'
}

// ============================================================
// 国际化配置
// ============================================================
export const i18nConfig = {
  /** 默认语言 */
  defaultLocale: 'zh-CN',
  /** 支持的语言列表 */
  supportedLocales: [
    { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
  ],
  /** 是否使用 Cookie 存储语言偏好 */
  useCookie: true,
  /** Cookie 名称 */
  cookieName: 'vue3_admin_locale',
  /** Cookie 过期时间（天） */
  cookieExpires: 365
}

// ============================================================
// 全局导出
// ============================================================
export const config = {
  app: appConfig,
  router: routerConfig,
  api: apiConfig,
  layout: layoutConfig,
  sidebar: sidebarConfig,
  tagsView: tagsViewConfig,
  storage: storageConfig,
  message: messageConfig,
  logger: loggerConfig,
  mock: mockConfig,
  i18n: i18nConfig
}

export default config