// 请求响应参数（不包含data）
export interface Result {
  code: number
  message: string
}

// 请求响应参数（包含data）
export interface ResultData<T = any> extends Result {
  data: T
}

// 登录模块
export namespace Login {
  export interface ReqLoginForm {
    username: string
    password: string
    remember?: boolean
  }
  export interface ResLogin {
    id: number | string
    token: string
    refreshToken?: string
    expires: number
  }
  export interface UserInfo {
    id: number
    name: string
    username: string | null
    email: string | null
    phone: string | null
    avatar: string | null
    deptId?: number | string
    deptName?: string
    permissions: string[]
    remark?: string | null
    roles: string[]
    roleName: string
    isSuper: number
    createdAt?: string
    updatedAt?: string
  }
}
