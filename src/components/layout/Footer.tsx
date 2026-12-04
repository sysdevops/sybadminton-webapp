import { Link } from 'react-router'
import { useAuth } from '@/providers/AuthProvider'
import { landingNav, mainNav, paths } from '@/routes/paths'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { isAuthenticated } = useAuth()
  const links = isAuthenticated
    ? [...mainNav.filter((n) => n.to !== paths.admin), { to: paths.contact, label: 'Liên hệ' }].map((n) => ({
        key: n.to,
        to: n.to as string | { pathname: string; hash: string },
        label: n.label,
      }))
    : landingNav.map((n) => ({ key: n.hash, to: { pathname: paths.home, hash: n.hash }, label: n.label }))

  return (
    <footer className="border-t border-outline-variant/40 bg-surface-container-low">
      <div className="flex w-full flex-col items-center justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row lg:px-10">
        <div className="flex flex-col items-center gap-1 md:flex-row md:gap-3">
          <span className="text-lg font-bold text-primary">SY Badminton Academy</span>
          <span className="text-xs text-on-surface-variant">© {YEAR} SY Badminton Academy. All rights reserved.</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.key} to={l.to} className="text-on-surface-variant transition-colors duration-200 hover:text-primary">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
