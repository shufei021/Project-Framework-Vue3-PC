import { ref, unref, watchEffect } from 'vue'
import type { Ref } from 'vue'

interface RequestOptions {
  immediate?: boolean
  onSuccess?: (data: any) => void
  onError?: (error: Error) => void
}

export function useRequest<T = any>(
  requestFn: (...args: any[]) => Promise<T>,
  params?: Ref<any> | any,
  options: RequestOptions = {}
) {
  const { immediate = true, onSuccess, onError } = options
  
  const loading = ref(false)
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)

  async function execute(...args: any[]) {
    loading.value = true
    error.value = null
    
    try {
      const requestParams = unref(params)
      const result = await requestFn(requestParams, ...args)
      data.value = result
      onSuccess?.(result)
      return result
    } catch (e) {
      error.value = e as Error
      onError?.(e as Error)
      throw e
    } finally {
      loading.value = false
    }
  }

  if (immediate) {
    watchEffect(() => {
      execute()
    })
  }

  return {
    data,
    loading,
    error,
    execute
  }
}