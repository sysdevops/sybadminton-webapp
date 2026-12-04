import { clsx } from 'clsx'
import { Button } from './Button'
import { Icon } from './Icon'

export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx('animate-pulse rounded-xl bg-surface-container', className)} />
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl bg-error-container/50 p-6 text-center text-on-error-container">
      <Icon name="error" className="text-3xl" />
      <p className="text-sm font-semibold">{message ?? 'Đã có lỗi xảy ra'}</p>
      {onRetry && (
        <Button size="xs" variant="tonal" icon="refresh" onClick={onRetry}>
          Thử lại
        </Button>
      )}
    </div>
  )
}

export function EmptyState({ icon = 'inbox', message }: { icon?: string; message: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-8 text-center text-on-surface-variant">
      <Icon name={icon} className="text-3xl" />
      <p className="text-sm">{message}</p>
    </div>
  )
}
