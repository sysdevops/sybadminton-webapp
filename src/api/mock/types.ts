import type { InternalAxiosRequestConfig } from 'axios'

export interface MockRequest {
  params: Record<string, string>
  query: Record<string, string>
  body: unknown
  headers: InternalAxiosRequestConfig['headers']
}

export type MockHandler = (req: MockRequest) => unknown | Promise<unknown>

export interface MockRoute {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path: string
  handler: MockHandler
}

export class MockHttpError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}
