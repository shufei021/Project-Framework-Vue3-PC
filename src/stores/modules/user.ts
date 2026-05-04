/**
 * 用户状态管理
 * 管理用户登录状态、用户信息、权限、角色等
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login, logout, getUserInfo } from '@/apis/modules/login'
import { setToken, getToken, removeToken } from '@/utils/storage'
import { resetRouter } from '@/router'
import { Login } from '@/apis/interface'
import { useAuthStore } from '@/stores/modules/auth'
import { initDynamicRouter } from '@/router/dynamicRouter'
import { ElMessage } from 'element-plus'
import { config } from '@/config'
import router from '@/router'
// ============================================================
// Store 定义
// ============================================================

export const useUserStore = defineStore(
  'user',
  () => {
    // ============================================================
    // State - 状态
    // ============================================================

    /** 认证令牌 */
    const token = ref<string>(getToken() || '')

    /** 刷新令牌 */
    const refreshToken = ref<string>('')

    /** 用户信息 */
    const userInfo = ref<Login.UserInfo | null>(null)

    /** 用户权限列表 */
    const permissions = ref<string[]>([])

    /** 用户角色列表 */
    const roles = ref<string[]>([])

    /** 动态路由是否已添加 */
    const isRoutesAdded = ref(false)

    /** 登录 loading */
    const loginLoading = ref(false)

    const expires = ref<number>(0)

    // ============================================================
    // Getters - 计算属性
    // ============================================================

    /** 是否已登录 */
    const isLoggedIn = computed(() => !!token.value)

    /** 用户名 */
    const username = computed(() => userInfo.value?.username || '未登录')

    /** 用户头像 */
    const avatar = computed(() => userInfo.value?.avatar || '')

    /** 用户 ID */
    const userId = computed(() => userInfo.value?.id || '')

    /** 用户邮箱 */
    const email = computed(() => userInfo.value?.email || '')

    /** 用户部门 */
    const deptName = computed(() => userInfo.value?.deptName || '')

    /** 是否是管理员 */
    const isAdmin = computed(() => roles.value.includes('admin'))

    // ============================================================
    // Actions - 操作
    // ============================================================

    /**
     * 登录
     */
    const loginAction = async (params: Login.ReqLoginForm) => {
      loginLoading.value = true
      try {
        const res = await login(params)
        if(res.code === 200){
          const { id: userId, token: newToken, refreshToken: newRefreshToken, expires } = res.data
  
          // 保存令牌
          token.value = newToken
          refreshToken.value = newRefreshToken || ''
          setToken(newToken)
         
          // 缓存用户信息
          // 根据token获取菜单列表 成功则加载路由 
          const authStore = useAuthStore()
          const flag = await authStore.getAuthMenuListAction()
            if (flag) {
              // 动态加载路由
              await initDynamicRouter()
              // 获取用户信息
              await getUserInfoAction(userId)
              // 清空 tabs
              // tabsStore.setTabs([])
              // 跳转主页
              
              router.push(config.app.homeUrl)
              ElMessage.success(res.message)
            }
        }
      } catch (error) {
        // 清除令牌
        token.value = ''
        refreshToken.value = ''
        removeToken()
        throw error
      } finally {
        loginLoading.value = false
      }
    }

    /**
     * 获取用户信息
     */
    const getUserInfoAction = async (userId:number |  string): Promise<Login.UserInfo> => {
      try {
        const res = await getUserInfo(userId)

        userInfo.value = res.data
        permissions.value = res.data?.permissions || []
        roles.value = res.data?.roles || []

        return res.data
      } catch (error) {
        // 获取用户信息失败，清除登录状态
        token.value = ''
        refreshToken.value = ''
        userInfo.value = null
        permissions.value = []
        roles.value = []
        removeToken()
        throw error
      }
    }

    /**
     * 退出登录
     */
    const logoutAction = async (showMessage = true) => {
      try {
        // 调用后端退出接口（可选）
        await logout().catch(() => {})
      } finally {
        // 无论接口是否成功，都清除本地状态
        resetUserState()
        resetRouter()
        isRoutesAdded.value = false

        if (showMessage) {
          // 使用动态导入避免循环依赖
          // const { ElMessage } = await import('element-plus')
          ElMessage.success('已退出登录')
        }
      }
    }

    /**
     * 重置用户状态
     */
    const resetUserState = () => {
      token.value = ''
      refreshToken.value = ''
      userInfo.value = null
      permissions.value = []
      roles.value = []
      removeToken()
    }

    /**
     * 检查是否有指定权限
     * @param permission 权限标识，如 'user:add'
     * @returns 是否有权限
     */
    const hasPermission = (permission: string): boolean => {
      // 管理员拥有所有权限
      if (isAdmin.value) return true
      return permissions.value.includes(permission)
    }

    /**
     * 检查是否有任意一个权限
     * @param permissionList 权限标识列表
     * @returns 是否有任一权限
     */
    const hasAnyPermission = (permissionList: string[]): boolean => {
      if (isAdmin.value) return true
      return permissionList.some((p) => permissions.value.includes(p))
    }

    /**
     * 检查是否有所有权限
     * @param permissionList 权限标识列表
     * @returns 是否拥有所有权限
     */
    const hasAllPermissions = (permissionList: string[]): boolean => {
      if (isAdmin.value) return true
      return permissionList.every((p) => permissions.value.includes(p))
    }

    /**
     * 检查是否有指定角色
     * @param role 角色标识，如 'admin'
     * @returns 是否有该角色
     */
    const hasRole = (role: string): boolean => {
      return roles.value.includes(role)
    }

    /**
     * 更新用户信息
     */
    const updateUserInfo = (info: Partial<Login.UserInfo>) => {
      if (userInfo.value) {
        Object.assign(userInfo.value, info)
      }
    }

    /**
     * 更新头像
     */
    const updateAvatar = (avatarUrl: string) => {
      if (userInfo.value) {
        userInfo.value.avatar = avatarUrl
      }
    }

    // ============================================================
    // 导出
    // ============================================================

    return {
      // State
      token,
      refreshToken,
      userInfo,
      permissions,
      roles,
      isRoutesAdded,
      loginLoading,
      expires,

      // Getters
      isLoggedIn,
      username,
      avatar,
      userId,
      email,
      deptName,
      isAdmin,

      // Actions
      loginAction,
      getUserInfoAction,
      logoutAction,
      resetUserState,
      hasPermission,
      hasAnyPermission,
      hasAllPermissions,
      hasRole,
      updateUserInfo,
      updateAvatar
    }
  },
  {
    // 持久化配置
    persist: {
      key: 'user-store',
      storage: localStorage,
      // 只持久化关键字段（token 必须持久化）
      paths: ['token', 'refreshToken', 'isRoutesAdded']
    }
  }
)