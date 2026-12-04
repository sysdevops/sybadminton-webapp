import { clsx } from 'clsx'
import { Outlet, useLocation } from 'react-router'
import { useAuth } from '@/providers/AuthProvider'
import { paths } from '@/routes/paths'
import { Footer } from './Footer'
import { Header } from './Header'

export function AppLayout() {
  const { pathname } = useLocation()
  const { isAuthenticated } = useAuth()
  // Landing page tự quản lý các section tràn viền nên không cần padding
  const isLanding = pathname === paths.home && !isAuthenticated

  return (
    <div className="flex min-h-screen flex-col antialiased">
      <Header />
      <main
        // key theo pathname để mỗi lần chuyển tab có hiệu ứng vào trang
        key={pathname}
        className={clsx(
          'animate-page-in w-full flex-1',
          !isLanding && 'stagger space-y-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-8',
        )}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
