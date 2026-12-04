import { Link } from 'react-router'
import { mainNav, paths } from '@/routes/paths'

const YEAR = new Date().getFullYear()
const links = [...mainNav.filter((n) => n.to !== paths.admin), { to: paths.contact, label: 'Liên hệ' }]

export function Footer() {
  return (
    <footer className="mt-12 bg-surface-container">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <div className="flex flex-col items-center gap-1 md:flex-row md:gap-3">
          <span className="font-headline text-lg font-bold text-primary">SY Badminton Academy</span>
          <span className="text-xs text-on-surface-variant">
            © {YEAR} SY Badminton Academy. All rights reserved.
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-on-surface-variant transition-colors duration-200 hover:text-primary">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
