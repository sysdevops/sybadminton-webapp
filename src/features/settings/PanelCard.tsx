import { clsx } from 'clsx'
import type { ReactNode } from 'react'

const tagTones = {
  primary: 'bg-primary-fixed text-on-primary-fixed-variant',
  tertiary: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  secondary: 'bg-secondary-container text-on-secondary-container',
}

export function Tag({ tone, children }: { tone: keyof typeof tagTones; children: ReactNode }) {
  return <span className={clsx('rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap', tagTones[tone])}>{children}</span>
}

interface PanelCardProps {
  title: string
  tag?: ReactNode
  description?: string
  children?: ReactNode
}

export function PanelCard({ title, tag, description, children }: PanelCardProps) {
  return (
    <div className="space-y-3 rounded-xl bg-surface-container-low p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-headline font-bold text-on-surface">{title}</h3>
        {tag}
      </div>
      {description && <p className="text-xs leading-relaxed text-on-surface-variant">{description}</p>}
      {children}
    </div>
  )
}
