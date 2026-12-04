import { clsx } from 'clsx'
import type { ButtonHTMLAttributes } from 'react'
import { Icon } from './Icon'

type Variant = 'primary' | 'tonal' | 'ghost'
type Size = 'xs' | 'sm' | 'md'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  icon?: string
  loading?: boolean
}

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-on-primary-fixed-variant dark:hover:bg-primary-fixed-dim shadow-sm',
  tonal: 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
  ghost: 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface',
}

const sizes: Record<Size, string> = {
  xs: 'px-3 py-1.5 text-xs rounded-lg gap-1',
  sm: 'px-4 py-2 text-sm rounded-xl gap-1.5',
  md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
}

export function Button({
  variant = 'primary',
  size = 'sm',
  icon,
  loading,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-60',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Icon name="progress_activity" className="animate-spin text-base" />
      ) : (
        icon && <Icon name={icon} className={size === 'xs' ? 'text-sm' : 'text-base'} />
      )}
      {children}
    </button>
  )
}
