/* oxlint-disable react/only-export-components -- file cấu hình router, không cần fast refresh */
import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { Skeleton } from '@/components/ui/States'
import { paths } from './paths'

const HomePage = lazy(() => import('@/pages/HomePage'))
const AdminPage = lazy(() => import('@/pages/AdminPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const PlaceholderPage = lazy(() => import('@/pages/PlaceholderPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const page = (el: ReactNode) => <Suspense fallback={<Skeleton className="h-96" />}>{el}</Suspense>

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: paths.home, element: page(<HomePage />) },
      // Khi backend có auth, bọc bằng <RequireAuth> (src/routes/RequireAuth.tsx)
      { path: paths.admin, element: page(<AdminPage />) },
      { path: paths.stats, element: page(<PlaceholderPage title="Thống kê" icon="monitoring" />) },
      { path: paths.schedule, element: page(<PlaceholderPage title="Lịch" icon="calendar_month" />) },
      { path: paths.tuition, element: page(<PlaceholderPage title="Học phí" icon="payments" />) },
      { path: paths.contact, element: page(<PlaceholderPage title="Liên hệ" icon="call" />) },
      { path: paths.login, element: page(<LoginPage />) },
      { path: '*', element: page(<NotFoundPage />) },
    ],
  },
])
