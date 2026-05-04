// localStorage 封装
const TOKEN_KEY = 'token'
const USER_KEY = 'user'

// Token 操作
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

// 通用存储操作
export function getStorage<T = any>(key: string): T | null {
  const value = localStorage.getItem(key)
  if (value) {
    try {
      return JSON.parse(value) as T
    } catch {
      return value as unknown as T
    }
  }
  return null
}

export function setStorage(key: string, value: any): void {
  const val = typeof value === 'object' ? JSON.stringify(value) : String(value)
  localStorage.setItem(key, val)
}

export function removeStorage(key: string): void {
  localStorage.removeItem(key)
}

export function clearStorage(): void {
  localStorage.clear()
}