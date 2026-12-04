import { Outlet } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col antialiased">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-6 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
