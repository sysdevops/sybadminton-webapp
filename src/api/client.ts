import axios from 'axios'
import { env } from '@/lib/env'
import { STORAGE_KEYS, storage } from '@/lib/storage'
import { toApiError } from './errors'
import { mockAdapter } from './mock/adapter'

/**
 * Axios instance dùng chung cho toàn app.
 * - Tự gắn Bearer token
 * - Chuẩn hoá lỗi thành ApiError
 * - Khi VITE_USE_MOCK=true, request được phục vụ bởi mock adapter (không gọi mạng)
 */
export const http = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
  ...(env.useMock ? { adapter: mockAdapter } : {}),
})

http.interceptors.request.use((config) => {
  const token = storage.get(STORAGE_KEYS.token)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

type UnauthorizedHandler = () => void
let onUnauthorized: UnauthorizedHandler | null = null
export const setUnauthorizedHandler = (fn: UnauthorizedHandler | null) => {
  onUnauthorized = fn
}

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const apiError = toApiError(err)
    if (apiError.status === 401) onUnauthorized?.()
    return Promise.reject(apiError)
  },
)
