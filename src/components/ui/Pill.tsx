import { clsx } from 'clsx'
import type { ReactNode } from 'react'

export type Tone = 'primary' | 'tertiary' | 'secondary' | 'error'

const tones: Record<Tone, { bg: string; dot: string }> = {
  primary: { bg: 'bg-primary-fixed text-on-primary-fixed-variant', dot: 'bg-primary' },
  tertiary: { bg: 'bg-tertiary-fixed text-on-tertiary-fixed-variant', dot: 'bg-tertiary' },
  secondary: { bg: 'bg-secondary-container text-on-secondary-container', dot: 'bg-secondary' },
  error: { bg: 'bg-error-container text-on-error-container', dot: 'bg-error' },
}

interface PillProps {
  tone?: Tone
  dot?: boolean
  shape?: 'full' | 'md'
  className?: string
  children: ReactNode
}

/** Nhãn trạng thái / phân loại dạng viên thuốc */
export function Pill({ tone = 'secondary', dot, shape = 'full', className, children }: PillProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 text-xs font-semibold',
        shape === 'full' ? 'rounded-full px-3 py-1' : 'rounded-md px-2.5 py-1',
        tones[tone].bg,
        className,
      )}
    >
      {dot && <span className={clsx('h-1.5 w-1.5 rounded-full', tones[tone].dot)} />}
      {children}
    </span>
  )
}
