import { clsx } from 'clsx'
import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { useAuth } from '@/providers/AuthProvider'
import { useTheme } from '@/providers/ThemeProvider'
import { landingNav, mainNav, paths } from '@/routes/paths'

const roundBtn =
  'flex h-10 items-center justify-center rounded-full bg-header-hover text-on-header transition-all duration-200 hover:bg-white/20 active:scale-95'

/** Link có gạch chân trượt ra khi active / hover */
const navLinkBase =
  'relative whitespace-nowrap px-1 py-1.5 text-[15px] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-header-accent after:transition-transform after:duration-300'

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      navLinkBase,
      isActive
        ? 'font-semibold text-on-header after:scale-x-100'
        : 'text-on-header-muted after:scale-x-0 hover:text-on-header hover:after:scale-x-100',
    )

  const handleLogout = () => {
    logout()
    navigate(paths.home)
  }

  const items = user
    ? mainNav.map((n) => ({ key: n.to, to: n.to, label: n.label, end: n.to === paths.home }))
    : landingNav.map((n) => ({ key: n.hash, to: { pathname: paths.home, hash: n.hash }, label: n.label, end: false }))

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 border-b border-header-border bg-header text-on-header transition-shadow duration-300',
        scrolled && 'shadow-lg shadow-black/15',
      )}
    >
      <div className="flex w-full items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <Link to={paths.home} className="group flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-on-header ring-1 ring-white/20 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-105">
            <Icon name="sports_tennis" className="text-xl" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-lg font-bold tracking-tight">SY Badminton</span>
            <span className="whitespace-nowrap text-xs text-on-header-muted">Academy &amp; Operations</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
          {items.map((item) =>
            user ? (
              <NavLink key={item.key} to={item.to} end={item.end} className={navClass}>
                {item.label}
              </NavLink>
            ) : (
              <Link key={item.key} to={item.to} className={navClass({ isActive: false })}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Đổi giao diện sáng/tối"
            onClick={toggleTheme}
            className={clsx(roundBtn, 'w-10')}
          >
            <Icon
              key={theme}
              name={theme === 'dark' ? 'light_mode' : 'dark_mode'}
              className="animate-pop-in text-xl"
            />
          </button>
          {/* TODO: tích hợp i18n */}
          <button type="button" aria-label="Đổi ngôn ngữ" className={clsx(roundBtn, 'hidden gap-2 px-3 xl:flex')}>
            <span role="img" aria-label="Cờ Việt Nam" className="text-base leading-none">
              🇻🇳
            </span>
            <Icon name="translate" className="text-lg" />
          </button>

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              title="Đăng xuất"
              className="flex items-center gap-2 rounded-xl bg-header-hover px-4 py-2.5 text-sm font-semibold text-on-header transition-all hover:bg-white/20 active:scale-95"
            >
              <Icon name="account_circle" className="text-lg" />
              <span className="hidden sm:inline">{user.name}</span>
              <Icon name="logout" className="text-base text-on-header-muted" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate(paths.login)}
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#1f3d2a] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 dark:bg-primary dark:text-on-primary"
            >
              <Icon name="login" className="text-lg" />
              <span className="hidden whitespace-nowrap sm:inline">Đăng nhập</span>
            </button>
          )}

          <button
            type="button"
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className={clsx(roundBtn, 'w-10 lg:hidden')}
          >
            <Icon key={String(menuOpen)} name={menuOpen ? 'close' : 'menu'} className="animate-pop-in text-xl" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="animate-slide-down flex flex-col gap-1 border-t border-white/10 px-4 py-3 sm:px-6 lg:hidden">
          {items.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                clsx(
                  'rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive && user ? 'bg-white/15 font-bold text-on-header' : 'text-on-header-muted hover:bg-header-hover',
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
