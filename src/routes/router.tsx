/* oxlint-disable react/only-export-components -- file cấu hình router, không cần fast refresh */
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { Skeleton } from '@/components/ui/States'
import { paths } from './paths'
import { RequireAuth } from './RequireAuth'
import { useAuth } from '@/providers/AuthProvider'

const HomePage = lazy(() => import('@/pages/HomePage'))
const AdminPage = lazy(() => import('@/pages/AdminPage'))
const LandingPage = lazy(() => import('@/pages/LandingPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const PlaceholderPage = lazy(() => import('@/pages/PlaceholderPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const page = (el: ReactNode) => <Suspense fallback={<Skeleton className="h-96" />}>{el}</Suspense>
const guarded = (el: ReactNode) => page(<RequireAuth>{el}</RequireAuth>)

/** Chưa đăng nhập → landing page giới thiệu lớp; đã đăng nhập → trang chủ học viên */
function HomeGate() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <HomePage /> : <LandingPage />
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: paths.home, element: page(<HomeGate />) },
      { path: paths.admin, element: guarded(<AdminPage />) },
      { path: paths.stats, element: guarded(<PlaceholderPage title="Thống kê" icon="monitoring" />) },
      { path: paths.schedule, element: guarded(<PlaceholderPage title="Lịch" icon="calendar_month" />) },
      { path: paths.tuition, element: guarded(<PlaceholderPage title="Học phí" icon="payments" />) },
      { path: paths.contact, element: page(<PlaceholderPage title="Liên hệ" icon="call" />) },
      { path: paths.login, element: page(<LoginPage />) },
      { path: '*', element: page(<NotFoundPage />) },
    ],
  },
])
