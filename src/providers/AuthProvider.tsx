import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authService, setUnauthorizedHandler } from '@/api'
import { STORAGE_KEYS, storage } from '@/lib/storage'
import type { AuthUser, LoginPayload } from '@/types'

interface AuthCtx {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (payload: LoginPayload) => Promise<AuthUser>
  logout: () => void
}

const AuthContext = createContext<AuthCtx | null>(null)
const USER_KEY = 'sy-user'

function readUser(): AuthUser | null {
  const raw = storage.get(USER_KEY)
  if (!raw || !storage.get(STORAGE_KEYS.token)) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readUser)

  const logout = useCallback(() => {
    storage.remove(STORAGE_KEYS.token)
    storage.remove(USER_KEY)
    setUser(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  const login = useCallback(async (payload: LoginPayload) => {
    const res = await authService.login(payload)
    storage.set(STORAGE_KEYS.token, res.accessToken)
    storage.set(USER_KEY, JSON.stringify(res.user))
    setUser(res.user)
    return res.user
  }, [])

  const value = useMemo(() => ({ user, isAuthenticated: !!user, login, logout }), [user, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth phải được dùng bên trong AuthProvider')
  return ctx
}
