import { clsx } from 'clsx'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { useAuth } from '@/providers/AuthProvider'
import { useTheme } from '@/providers/ThemeProvider'
import { mainNav, paths } from '@/routes/paths'

const roundBtn =
  'flex h-10 items-center justify-center rounded-full bg-surface-container text-on-surface-variant transition-all duration-200 hover:bg-surface-container-high active:scale-95'

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const navClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'px-3 py-1.5 transition-all duration-200 active:scale-95',
      isActive
        ? 'border-b-2 border-primary pb-1 font-bold text-primary'
        : 'rounded-lg font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
    )

  return (
    <header className="sticky top-0 z-40 bg-surface-container-low shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link to={paths.home} className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Icon name="sports_tennis" className="text-xl" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-xl font-bold tracking-tight text-primary">SY Badminton</span>
            <span className="text-xs text-on-surface-variant">Academy &amp; Operations</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {mainNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === paths.home} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Đổi giao diện sáng/tối"
            onClick={toggleTheme}
            className={clsx(roundBtn, 'w-10')}
          >
            <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} className="text-xl" />
          </button>
          {/* TODO: tích hợp i18n */}
          <button type="button" aria-label="Đổi ngôn ngữ" className={clsx(roundBtn, 'hidden gap-2 px-3 sm:flex')}>
            <span role="img" aria-label="Cờ Việt Nam" className="text-base leading-none">
              🇻🇳
            </span>
            <Icon name="translate" className="text-lg" />
          </button>

          {user ? (
            <button
              type="button"
              onClick={logout}
              title="Đăng xuất"
              className="flex items-center gap-2 rounded-xl bg-surface-container px-4 py-2.5 text-sm font-semibold text-on-surface transition-all hover:bg-surface-container-high active:scale-95"
            >
              <Icon name="account_circle" className="text-lg" />
              <span className="hidden sm:inline">{user.name}</span>
              <Icon name="logout" className="text-base text-on-surface-variant" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate(paths.login)}
              className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary shadow-sm transition-all duration-200 hover:bg-on-primary-fixed-variant active:scale-95 dark:hover:bg-primary-fixed-dim"
            >
              <Icon name="admin_panel_settings" className="text-lg" />
              <span className="hidden sm:inline">Đăng nhập</span>
            </button>
          )}

          <button
            type="button"
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className={clsx(roundBtn, 'w-10 md:hidden')}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="text-xl" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-outline-variant/40 px-6 py-3 md:hidden">
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === paths.home}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                clsx(
                  'rounded-lg px-3 py-2 text-sm',
                  isActive ? 'bg-primary-fixed font-bold text-on-primary-fixed-variant' : 'text-on-surface-variant',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
