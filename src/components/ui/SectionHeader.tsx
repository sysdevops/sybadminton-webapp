import { clsx } from 'clsx'
import type { ReactNode } from 'react'
import { Icon } from './Icon'

interface SectionHeaderProps {
  icon: string
  iconTone?: 'primary' | 'tertiary'
  title: string
  description?: string
  actions?: ReactNode
}

export function SectionHeader({ icon, iconTone = 'primary', title, description, actions }: SectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
      <div className="flex items-center gap-3">
        <div
          className={clsx(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
            iconTone === 'primary'
              ? 'bg-primary-fixed text-on-primary-fixed-variant'
              : 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
          )}
        >
          <Icon name={icon} className="text-xl" />
        </div>
        <div>
          <h2 className="font-headline text-2xl font-bold text-on-surface">{title}</h2>
          {description && <p className="text-sm text-on-surface-variant">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
