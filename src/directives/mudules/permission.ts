import type { Directive, DirectiveBinding } from 'vue'
import { useUserStore } from '@/stores/modules/user'

export const permission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { value } = binding
    const userStore = useUserStore()
    
    if (value && typeof value === 'string') {
      const hasPermission = userStore.hasPermission(value)
      
      if (!hasPermission) {
        el.parentNode?.removeChild(el)
      }
    } else if (value && Array.isArray(value)) {
      const hasPermission = value.some((permission) => userStore.hasPermission(permission))
      
      if (!hasPermission) {
        el.parentNode?.removeChild(el)
      }
    } else {
      throw new Error('权限指令需要传入权限标识符')
    }
  }
}