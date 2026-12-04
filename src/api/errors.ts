import { isAxiosError } from 'axios'
import type { ApiErrorBody } from '@/types'

export class ApiError extends Error {
  readonly status: number
  readonly code?: string
  readonly details?: unknown

  constructor(status: number, body: ApiErrorBody) {
    super(body.message)
    this.name = 'ApiError'
    this.status = status
    this.code = body.code
    this.details = body.details
  }
}

/** Chuyển mọi lỗi (axios/network/khác) thành ApiError để UI xử lý thống nhất */
export function toApiError(err: unknown): ApiError {
  if (err instanceof ApiError) return err
  if (isAxiosError<Partial<ApiErrorBody>>(err)) {
    const status = err.response?.status ?? 0
    const message =
      err.response?.data?.message ??
      (status === 0 ? 'Không thể kết nối máy chủ' : `Lỗi máy chủ (${status})`)
    return new ApiError(status, { message, code: err.response?.data?.code, details: err.response?.data?.details })
  }
  return new ApiError(0, { message: err instanceof Error ? err.message : 'Lỗi không xác định' })
}
