/**
 * Pinia Store 统一入口
 * 用于创建 Pinia 实例和相关配置
 */
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

/**
 * 创建 Pinia 实例
 */
export const pinia = createPinia()

// 注册持久化插件
pinia.use(piniaPluginPersistedstate)


export default pinia