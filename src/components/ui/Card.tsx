import { clsx } from 'clsx'
import type { HTMLAttributes } from 'react'

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx('rounded-xl bg-surface-container-lowest shadow-soft ring-1 ring-outline-variant/30 transition-shadow duration-300', className)} {...rest} />
}
