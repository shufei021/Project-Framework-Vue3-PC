/**
 * 全局错误处理工具
 * 用于捕获和处理应用中的各类错误
 */

import type { App } from 'vue'
import { ElMessage, ElNotification } from 'element-plus'
import router from '@/router'
import { useUserStore } from '@/stores/modules/user'

// ============================================================
// 错误类型枚举
// ============================================================

export enum ErrorType {
  /** Vue 渲染错误 */
  VUE_ERROR = 'VUE_ERROR',
  /** Promise 未捕获错误 */
  PROMISE_ERROR = 'PROMISE_ERROR',
  /** HTTP 请求错误 */
  HTTP_ERROR = 'HTTP_ERROR',
  /** 业务逻辑错误 */
  BUSINESS_ERROR = 'BUSINESS_ERROR',
  /** 未知错误 */
  UNKNOWN_ERROR = 'UNKNOWN_ERROR'
}

// ============================================================
// 自定义错误类
// ============================================================

export class AppError extends Error {
  type: ErrorType
  code: number | string
  detail: any
  showMessage: boolean

  constructor(
    message: string,
    type: ErrorType = ErrorType.UNKNOWN_ERROR,
    code: number | string = 500,
    detail: any = null,
    showMessage: boolean = true
  ) {
    super(message)
    this.name = 'AppError'
    this.type = type
    this.code = code
    this.detail = detail
    this.showMessage = showMessage
  }
}

// ============================================================
// 错误日志记录
// ============================================================

class ErrorLogger {
  private logs: Array<{
    time: string
    type: ErrorType
    message: string
    stack?: string
    detail?: any
  }> = []

  /**
   * 记录错误日志
   */
  log(error: Error | AppError, type: ErrorType = ErrorType.UNKNOWN_ERROR) {
    const logEntry = {
      time: new Date().toISOString(),
      type,
      message: error.message,
      stack: error.stack,
      detail: error instanceof AppError ? error.detail : undefined
    }

    this.logs.push(logEntry)

    // 开发环境打印完整日志
    if (import.meta.env.DEV) {
      console.group(`%c[${type}] %c${error.message}`, 'color: red;', 'color: #666;')
      console.error('错误详情:', logEntry)
      console.error('错误堆栈:', error.stack)
      console.groupEnd()
    }

    // 生产环境上报到服务端（示例）
    if (import.meta.env.PROD) {
      this.reportToServer(logEntry)
    }
  }

  /**
   * 上报错误到监控服务（如 Sentry、阿里云 ARMS 等）
   */
  private reportToServer(logEntry: any) {
    // 示例：使用 navigator.sendBeacon 上报
    // 实际项目中接入 Sentry、Fundebug 等监控平台
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(logEntry)], { type: 'application/json' })
        navigator.sendBeacon('/api/error-report', blob)
      }
    } catch (e) {
      console.warn('错误上报失败:', e)
    }
  }

  /**
   * 获取所有日志（开发调试用）
   */
  getLogs() {
    return this.logs
  }

  /**
   * 清空日志
   */
  clearLogs() {
    this.logs = []
  }
}

export const errorLogger = new ErrorLogger()

// ============================================================
// 错误处理映射表（HTTP 状态码）
// ============================================================

const httpErrorHandler: Record<number, { message: string; action?: () => void }> = {
  400: {
    message: '请求参数错误，请检查输入'
  },
  401: {
    message: '登录已过期，请重新登录',
    action: () => {
      const userStore = useUserStore()
      userStore.logoutAction()
      router.push({
        path: '/login',
      })
    }
  },
  403: {
    message: '没有权限访问该资源',
    action: () => {
      router.push('/403')
    }
  },
  404: {
    message: '请求的资源不存在'
  },
  405: {
    message: '请求方法不允许'
  },
  408: {
    message: '请求超时，请稍后重试'
  },
  429: {
    message: '请求过于频繁，请稍后再试'
  },
  500: {
    message: '服务器内部错误，请稍后重试'
  },
  502: {
    message: '网关错误'
  },
  503: {
    message: '服务暂时不可用，请稍后重试'
  },
  504: {
    message: '网关超时'
  }
}

// ============================================================
// 核心错误处理函数
// ============================================================

/**
 * HTTP 错误处理
 */
export function handleHttpError(status: number, message?: string, data?: any) {
  const handler = httpErrorHandler[status]

  if (handler) {
    // 根据状态码显示错误消息
    switch (status) {
      case 401:
        ElNotification({
          title: '认证失败',
          message: handler.message,
          type: 'error',
          duration: 5000
        })
        handler.action?.()
        break

      case 403:
        ElNotification({
          title: '权限不足',
          message: message || handler.message,
          type: 'warning',
          duration: 5000
        })
        handler.action?.()
        break

      case 500:
      case 502:
      case 503:
      case 504:
        ElNotification({
          title: '服务器错误',
          message: message || handler.message,
          type: 'error',
          duration: 5000
        })
        break

      default:
        ElMessage.error(message || handler.message)
    }

    // 记录错误日志
    const error = new AppError(
      message || handler.message,
      ErrorType.HTTP_ERROR,
      status,
      data
    )
    errorLogger.log(error, ErrorType.HTTP_ERROR)
  } else {
    ElMessage.error(message || `请求失败 (${status})`)
    errorLogger.log(
      new AppError(message || '未知HTTP错误', ErrorType.HTTP_ERROR, status, data),
      ErrorType.HTTP_ERROR
    )
  }
}

/**
 * 业务错误处理
 */
export function handleBusinessError(code: number, message: string) {
  switch (code) {
    case 10001:
      ElMessage.warning(message || '参数验证失败')
      break
    case 10002:
      ElMessage.warning(message || '数据不存在')
      break
    case 10003:
      ElMessage.warning(message || '操作不允许')
      break
    case 20001:
      ElMessage.warning(message || '用户名已存在')
      break
    case 20002:
      ElMessage.warning(message || '邮箱已被注册')
      break
    case 20003:
      ElMessage.error(message || '验证码错误')
      break
    case 30001:
      ElMessage.error(message || '文件上传失败')
      break
    default:
      ElMessage.error(message || '操作失败')
  }

  errorLogger.log(
    new AppError(message, ErrorType.BUSINESS_ERROR, code),
    ErrorType.BUSINESS_ERROR
  )
}

/**
 * Vue 错误处理（组件渲染错误、生命周期错误等）
 */
function vueErrorHandler(err: unknown, instance: any, info: string) {
  const error = err instanceof Error ? err : new Error(String(err))

  console.error(`[Vue Error] ${info}:`, error)

  // 生产环境显示友好提示
  if (import.meta.env.PROD) {
    ElMessage.error('页面发生错误，请刷新后重试')
  }

  errorLogger.log(
    new AppError(error.message, ErrorType.VUE_ERROR, 500, { instance, info }),
    ErrorType.VUE_ERROR
  )
}

/**
 * Promise 未捕获错误处理
 */
function promiseErrorHandler(event: PromiseRejectionEvent) {
  const error = event.reason instanceof Error ? event.reason : new Error(String(event.reason))

  console.error('[Promise Error]:', error)

  errorLogger.log(
    new AppError(error.message, ErrorType.PROMISE_ERROR, 500),
    ErrorType.PROMISE_ERROR
  )

  // 防止默认的控制台错误
  event.preventDefault()
}

/**
 * 全局脚本错误处理
 */
function globalErrorHandler(event: ErrorEvent) {
  const error = event.error || new Error(event.message)

  console.error('[Global Error]:', error)

  if (import.meta.env.PROD) {
    ElMessage.error('系统发生未知错误，请刷新页面后重试')
  }

  errorLogger.log(
    new AppError(error.message, ErrorType.UNKNOWN_ERROR),
    ErrorType.UNKNOWN_ERROR
  )

  // 防止默认的控制台错误
  event.preventDefault()
}

// ============================================================
// 初始化全局错误处理
// ============================================================

/**
 * 设置 Vue 应用的全局错误处理器
 */
export function setupErrorHandler(app: App) {
  // Vue 错误处理
  app.config.errorHandler = vueErrorHandler

  // Vue 警告处理（可选）
  app.config.warnHandler = (msg, instance, trace) => {
    if (import.meta.env.DEV) {
      console.warn(`[Vue Warn]: ${msg}`, { instance, trace })
    }
  }

  // Promise 未捕获错误
  window.addEventListener('unhandledrejection', promiseErrorHandler)

  // 全局脚本错误
  window.addEventListener('error', globalErrorHandler)

  // 应用卸载时移除事件监听（在 main.ts 中不需要手动调用）
  console.log('✅ 全局错误处理已启用')
}

// ============================================================
// 便捷使用函数
// ============================================================

/**
 * 简易错误包装，用于 try-catch
 * @param fn 要执行的异步函数
 * @param errorMessage 错误时的提示消息
 * @returns [error, result] 元组
 */
export async function tryCatch<T>(
  fn: () => Promise<T>,
  errorMessage?: string
): Promise<[Error | null, T | null]> {
  try {
    const result = await fn()
    return [null, result]
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    errorLogger.log(err)
    if (errorMessage) {
      ElMessage.error(errorMessage)
    }
    return [err, null]
  }
}

/**
 * 同步版本 try-catch
 */
export function tryCatchSync<T>(
  fn: () => T,
  errorMessage?: string
): [Error | null, T | null] {
  try {
    const result = fn()
    return [null, result]
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error))
    errorLogger.log(err)
    if (errorMessage) {
      ElMessage.error(errorMessage)
    }
    return [err, null]
  }
}