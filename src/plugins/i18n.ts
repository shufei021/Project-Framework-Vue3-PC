/**
 * Vue I18n 国际化插件配置
 */
import { createI18n } from 'vue-i18n'
import type { App } from 'vue'
import zhCN from '@/locales/zh-CN'
import en from '@/locales/en'

// ============================================================
// 支持的语言列表
// ============================================================

export const locales = [
  {
    key: 'zh-CN',
    label: '中文',
    i18nKey: 'language.zhCN'
  },
  {
    key: 'en',
    label: 'English',
    i18nKey: 'language.en'
  }
]

// ============================================================
// 语言包
// ============================================================

const messages = {
  'zh-CN': zhCN,
  en: en
}

// ============================================================
// 创建 i18n 实例
// ============================================================

/** 从 localStorage 获取保存的语言设置 */
const savedLocale = localStorage.getItem('app-locale') || 'zh-CN'

export const i18n = createI18n({
  legacy: false,        // 使用 Composition API 模式
  locale: savedLocale,  // 当前语言
  fallbackLocale: 'zh-CN', // 回退语言
  messages,
  globalInjection: true, // 全局注入 $t
  silentTranslationWarn: import.meta.env.PROD, // 生产环境静默翻译警告
  missingWarn: import.meta.env.DEV,
  fallbackWarn: import.meta.env.DEV,
  // 日期时间格式
  datetimeFormats: {
    'zh-CN': {
      short: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    },
    en: {
      short: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }
    }
  },
  // 数字格式
  numberFormats: {
    'zh-CN': {
      currency: {
        style: 'currency',
        currency: 'CNY'
      }
    },
    en: {
      currency: {
        style: 'currency',
        currency: 'USD'
      }
    }
  }
})

// ============================================================
// 工具函数
// ============================================================

/**
 * 切换语言
 */
export function setLocale(locale: string): void {
  if (i18n.mode === 'legacy') {
    i18n.global.locale = locale
  } else {
    ;(i18n.global.locale as any).value = locale
  }
  localStorage.setItem('app-locale', locale)
}

/**
 * 获取当前语言
 */
export function getLocale(): string {
  if (i18n.mode === 'legacy') {
    return i18n.global.locale
  }
  return (i18n.global.locale as any).value
}

/**
 * 注册 i18n 插件
 */
export function setupI18n(app: App) {
  app.use(i18n)
  console.log('✅ i18n 国际化插件已安装')
}

export default i18n