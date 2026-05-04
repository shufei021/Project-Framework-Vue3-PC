/**
 * 应用入口文件
 */
import { createApp } from 'vue'
import pinia from '@/stores'
import App from './App.vue'
import router from './router'
import { setupPlugins } from './plugins'
import { setupGlobDirectives } from '@/directives'
import { setupErrorHandler } from './utils/errorHandler'

// ============================================================
// 样式导入（顺序很重要）
// ============================================================



// 1. Element Plus 样式
import 'element-plus/dist/index.css'
// Element Plus 暗黑模式变量
import 'element-plus/theme-chalk/dark/css-vars.css'

// 2. 项目全局样式
import '@/assets/styles/global.scss'
import '@/assets/styles/transition.scss'
// import '@/assets/styles/element-override.scss'

// 3. NProgress 进度条样式
import 'nprogress/nprogress.css'

// SVG 图标注册
import 'virtual:svg-icons-register'

import { setupComponents } from '@/components/common'

// ============================================================
// 创建应用实例
// ============================================================

const app = createApp(App)

// ============================================================
// 插件注册（顺序很重要）
// ============================================================

// 1. 全局错误处理（最先注册，捕获所有后续错误）
setupErrorHandler(app)

// 2. Pinia 状态管理
app.use(pinia)

// 3. Vue Router 路由
app.use(router)

// 4. 批量注册插件（Element Plus、i18n、全局组件）
setupPlugins(app)

// 5. 全局自定义指令
setupGlobDirectives(app)

// 6. 设置全局注册组件
setupComponents(app)

// ============================================================
// 挂载应用
// ============================================================

app.mount('#app')

// ============================================================
// 启动日志
// ============================================================

console.log(
  `%c${import.meta.env.VITE_APP_TITLE} %cv${import.meta.env.VITE_APP_VERSION} %c启动成功!`,
  'color: #409EFF; font-size: 16px; font-weight: bold;',
  'color: #909399; font-size: 12px;',
  'color: #67C23A; font-size: 14px;'
)

console.log(`环境: ${import.meta.env.MODE}`)
console.log(`API 地址: ${import.meta.env.VITE_API_BASE_URL}`)