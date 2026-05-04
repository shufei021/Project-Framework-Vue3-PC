import { ElMessage } from "element-plus"
import type { InternalAxiosRequestConfig } from 'axios'

export const handleRequestHeader = (config: InternalAxiosRequestConfig) => {
  return config
}

export const handleAuth = (config: InternalAxiosRequestConfig) => {
  config.headers = config.headers || {}
  config.headers['token'] = localStorage.getItem('token') || ''
  return config
}

export const handleNetworkError = (errStatus: number | undefined) => {
    const statusMap: Record<number, string> = {
        400: "错误的请求",
        401: "未授权，请重新登录",
        403: "拒绝访问",
        404: "请求错误，未找到该资源",
        405: "请求方法未允许",
        408: "请求超时",
        500: "服务器端出错",
        501: "网络未实现",
        502: "网络错误",
        503: "服务不可用",
        504: "网络超时",
        505: "http版本不支持该请求",
    };

    const errMessage = errStatus ? (statusMap[errStatus] || `其他连接错误 -- ${errStatus}`) : "无法连接到服务器！";
  
    ElMessage.error(errMessage);
}

export const handleAuthError = (errno: string | number) => {
  const authErrMap: Record<string, string> = {
    '10031': '登录失效，需要重新登录',
    '10032': '您太久没登录，请重新登录~',
    '10033': '账户未绑定角色，请联系管理员绑定角色',
    '10034': '该用户未注册，请联系管理员注册用户',
    '10035': 'code 无法获取对应第三方平台用户',
    '10036': '该账户未关联员工，请联系管理员做关联',
    '10037': '账号已无效',
    '10038': '账号未找到',
  }

  if (authErrMap.hasOwnProperty(String(errno))) {
    ElMessage.error(authErrMap[String(errno)])
    logout()
    return false
  }

  return true
}

export const handleGeneralError = (errno: string | number, errmsg: string) => {
  if (errno !== '0' && errno !== 0) {
    ElMessage.error(errmsg)
    return false
  }

  return true
}

const logout = () => {
  localStorage.removeItem('token')
  window.location.href = '/login'
}
