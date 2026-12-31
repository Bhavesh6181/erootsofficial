import axios from 'axios'
import { clearAuthToken, getAuthToken } from './authToken'

const API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '/api' : '')
if (!API_BASE_URL) throw new Error('VITE_API_URL is required for production builds')

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
})

// Export API_BASE_URL for direct use (e.g., file downloads)
export { API_BASE_URL }

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken()
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !['/auth/login', '/auth/logout'].includes(String(error.config?.url || ''))) {
      clearAuthToken()
      window.location.href = '/admin'
    }
    return Promise.reject(error)
  }
)

export default api
