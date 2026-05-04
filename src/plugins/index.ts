/**
 * 插件统一注册入口
 */
import type { App } from 'vue'
import { setupElementPlus } from './element-plus'
import { setupI18n } from './i18n'
// import { setupGlobalComponents } from './globalComponents'

export function setupPlugins(app: App) {
  // Element Plus
  setupElementPlus(app)
  
  // 国际化
  setupI18n(app)
  
  // 全局组件
//   setupGlobalComponents(app)
  
  console.log('✅ 所有插件已注册')
}