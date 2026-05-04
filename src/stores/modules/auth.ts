import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getAuthMenuList } from '@/apis/modules/login'
import { getAllBreadcrumbList, getFlatMenuList, getShowMenuList } from '@/utils'
import { ElMessage } from 'element-plus'

export const useAuthStore = defineStore('admin-auth', () => {
  // ============================================================
  // State - 状态
  // ============================================================

  /** 按钮权限列表 */
  const authButtonList = ref<Record<string, unknown>>({})

  /** 菜单权限列表 */
  const authMenuList = ref<any[]>([])

  /** 当前页面的 router name，用来做按钮权限筛选 */
  const routeName = ref<string>('')

  // ============================================================
  // Getters - 计算属性
  // ============================================================

  /** 菜单权限列表 ==> 这里的菜单没有经过任何处理 */
  const authMenuListGet = computed(() => authMenuList.value)

  /** 菜单权限列表 ==> 扁平化之后的一维数组菜单，主要用来添加动态路由 */
  const flatMenuListGet = computed(() => getFlatMenuList(authMenuList.value))

  /** 菜单权限列表 ==> 左侧菜单栏渲染，需要剔除 isEnable === 0 */
  const showMenuListGet = computed(() => getShowMenuList(authMenuList.value))

  /** 递归处理后的所有面包屑导航列表 */
  const breadcrumbListGet = computed(() => getAllBreadcrumbList(authMenuList.value))

  // ============================================================
  // Actions - 操作
  // ============================================================

  /**
   * 获取权限菜单列表
   */
  const getAuthMenuListAction = async () => {
    try {
      const res = await getAuthMenuList()
      if (res.code === 200) {
        if (res.data.length === 0) {
          // 菜单列表为空，则跳转到登录页
          ElMessage.error('角色菜单列表为空，联系管理员')
          return false
        } else {
          // 成功获取菜单列表
          authMenuList.value = res.data
          return true
        }
      } else {
        ElMessage.error(res.message)
        // 获取菜单失败 则跳转到登录页
        return false
      }
    } catch (error) {
      console.log(error)
      return false
    }
  }

  // ============================================================
  // 导出
  // ============================================================

  return {
    // State
    authButtonList,
    authMenuList,
    routeName,

    // Getters
    authMenuListGet,
    flatMenuListGet,
    showMenuListGet,
    breadcrumbListGet,

    // Actions
    getAuthMenuListAction
  }
})
