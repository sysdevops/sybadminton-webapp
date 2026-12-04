import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '@/providers/AuthProvider'
import { paths } from './paths'

/** Bảo vệ route cần đăng nhập. Bật bằng cách bọc element trong router.tsx */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to={paths.login} replace state={{ from: location.pathname }} />
  return children
}
