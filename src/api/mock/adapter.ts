import { AxiosHeaders, type AxiosAdapter, type AxiosResponse } from 'axios'
import { routes } from './routes'
import { MockHttpError } from './types'

const LATENCY_MS = 300

function matchPath(pattern: string, path: string): Record<string, string> | null {
  const p = pattern.split('/').filter(Boolean)
  const a = path.split('/').filter(Boolean)
  if (p.length !== a.length) return null
  const params: Record<string, string> = {}
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(a[i])
    else if (p[i] !== a[i]) return null
  }
  return params
}

/** Adapter axios phục vụ request từ bộ route giả lập trong ./routes.ts */
export const mockAdapter: AxiosAdapter = async (config) => {
  const method = (config.method ?? 'get').toUpperCase()
  const url = new URL(config.url ?? '', 'http://mock.local')
  const query: Record<string, string> = Object.fromEntries(url.searchParams)
  for (const [k, v] of Object.entries(config.params ?? {})) {
    if (v !== undefined && v !== null && v !== '') query[k] = String(v)
  }
  const body = typeof config.data === 'string' && config.data ? JSON.parse(config.data) : config.data

  await new Promise((r) => setTimeout(r, LATENCY_MS))

  const respond = (status: number, data: unknown): AxiosResponse => ({
    data,
    status,
    statusText: String(status),
    headers: new AxiosHeaders(),
    config,
    request: {},
  })

  for (const route of routes) {
    if (route.method !== method) continue
    const params = matchPath(route.path, url.pathname)
    if (!params) continue
    try {
      const data = await route.handler({ params, query, body, headers: config.headers })
      return respond(200, data)
    } catch (e) {
      const status = e instanceof MockHttpError ? e.status : 500
      const res = respond(status, { message: e instanceof Error ? e.message : 'Mock error' })
      const err = Object.assign(new Error(`Request failed with status code ${status}`), {
        isAxiosError: true,
        response: res,
        config,
      })
      throw err
    }
  }

  throw Object.assign(new Error('Not found'), {
    isAxiosError: true,
    response: respond(404, { message: `[mock] Không có route ${method} ${url.pathname}` }),
    config,
  })
}
