
import axios from 'axios'
import {
	handleRequestHeader,
	handleAuth,
	handleAuthError,
	handleGeneralError,
	handleNetworkError
} from './tool'

const service = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // 设置统一的请求前缀
    timeout: 10000, // 设置统一的超时时长
  });

service.interceptors.request.use((config) => {
  config = handleRequestHeader(config)
  config = handleAuth(config)
	return config
})

service.interceptors.response.use(
    (response) => {
        if (response.status !== 200) return Promise.reject(response.data)
        handleAuthError(response.data.code)
        handleGeneralError(response.data.code, response.data.message)
        return response
    },
    (err) => {
        handleNetworkError(err?.response?.status || err)
        Promise.reject(err?.response || err)
    }
)
export default service

