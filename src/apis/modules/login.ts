import { get,post } from '@/apis/server'
import { Login } from '@/apis/interface'
import { Menu } from '@/apis/interface/system'

/**
 * @description: 登录模块接口列表
 */

// 用户登录
export const login = (params: Login.ReqLoginForm) => {
  return post<Login.ResLogin>('/user/login', params)
}

// 获取用户信息
export const getUserInfo = (userId: number | string) => {
  return get<Login.UserInfo>(`/userInfo/${userId}`)
}

// 获取菜单列表
export const getAuthMenuList = () => {
  return post<Menu[]>(`/menu/list`)
}

// 用户退出登录
export const logout = () => {
  return post('/logout')
}
