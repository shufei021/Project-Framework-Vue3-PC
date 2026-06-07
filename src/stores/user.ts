import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { getToken, removeToken, setToken } from '@/utils/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(getToken())
  const name = ref('Admin')
  const avatar = ref('https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png')

  const displayName = computed(() => name.value || 'Admin')

  async function login(username: string, password: string) {
    if (!username || !password) {
      throw new Error('Username and password are required')
    }
    const nextToken = `vue3-admin-token-${Date.now()}`
    token.value = nextToken
    name.value = username
    setToken(nextToken)
  }

  function logout() {
    token.value = ''
    removeToken()
  }

  return {
    token,
    name,
    avatar,
    displayName,
    login,
    logout,
  }
})
