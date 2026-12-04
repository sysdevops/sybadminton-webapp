import { clsx } from 'clsx'
import { ErrorState, Skeleton } from '@/components/ui/States'
import { useRoles } from '@/hooks/useSettings'
import { roleTone } from '@/lib/labels'

export function RolesPanel() {
  const { data, isPending, isError, error, refetch } = useRoles()

  if (isError) return <ErrorState message={error.message} onRetry={() => refetch()} />

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {isPending
        ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-32" />)
        : data.map((r) => (
            <div key={r.key} className="space-y-2 rounded-xl bg-surface-container-low p-5">
              <span className={clsx('rounded-md px-2.5 py-1 text-xs font-bold', roleTone[r.key])}>{r.label}</span>
              <h3 className="pt-1 font-headline font-bold text-on-surface">{r.title}</h3>
              <p className="text-xs leading-relaxed text-on-surface-variant">{r.description}</p>
            </div>
          ))}
    </div>
  )
}
