import { clsx } from 'clsx'

interface IconProps {
  name: string
  className?: string
  filled?: boolean
}

/** Material Symbols Outlined icon */
export function Icon({ name, className, filled }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={clsx('material-symbols-outlined', className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  )
}
