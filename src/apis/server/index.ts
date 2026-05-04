import http from './request'
import type { AxiosResponse } from 'axios'

/**
 * API 响应数据结构
 */
interface Response<T> {
  code: number
  message: string
  data: T
}

/**
 * get方法
 * @param {String} url 请求的url地址
 * @param {Object} params 请求时携带的参数
 * @param {Object} config 额外请求配置参数，便于拦截器里使用
 */
export function get<T = any>(
  url: string,
  params: Record<string, any> = {},
  config: Record<string, any> = {}
) {
  return http
    .get<Response<T>>(url, { params, ...config })
    .then((res: AxiosResponse<Response<T>>) => {
      if (res && res.data) {
        return res.data
      } else {
        throw new Error(`cancel：${url} 取消调用`)
      }
    })
}

/**
 * post方法
 * @param {String} url 请求的url地址
 * @param {Object} params 请求时携带的参数
 * @param {Object} config 额外请求配置参数，便于拦截器里使用
 */
export function post<T = any>(
  url: string,
  params: Record<string, any> = {},
  config: Record<string, any> = {}
) {
  return http.post<Response<T>>(url, params, config).then((res: AxiosResponse<Response<T>>) => {
      if (res && res.data) {
        return res.data
      } else {
        throw new Error(`cancel：${url} 取消调用`)
      }
  })
}
