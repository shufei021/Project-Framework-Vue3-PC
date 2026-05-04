/**
 * Store 通用类型定义
 */

/** 分页请求参数 */
export interface PaginationParams {
    page: number
    pageSize: number
    total?: number
  }
  
  /** 排序参数 */
  export interface SortParams {
    sortField?: string
    sortOrder?: 'asc' | 'desc'
  }
  
  /** 列表查询通用参数 */
  export interface ListQueryParams extends PaginationParams, SortParams {
    keyword?: string
    status?: number | string
    startTime?: string
    endTime?: string
    [key: string]: any
  }
  
  /** 分页响应数据 */
  export interface PaginatedData<T = any> {
    list: T[]
    total: number
    page: number
    pageSize: number
  }
  
  /** API 响应格式 */
  export interface ApiResponse<T = any> {
    code: number
    data: T
    message: string
    success: boolean
  }