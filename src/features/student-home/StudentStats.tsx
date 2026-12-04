import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { ErrorState, Skeleton } from '@/components/ui/States'
import { useStudentStats } from '@/hooks/useStudent'

const rateLabel = (rate: number) => (rate >= 90 ? 'Xuất sắc' : rate >= 75 ? 'Tốt' : rate >= 50 ? 'Khá' : 'Cần cố gắng')

export function StudentStats({ month }: { month: string }) {
  const { data, isPending, isError, error, refetch } = useStudentStats(month)

  if (isError) return <ErrorState message={error.message} onRetry={() => refetch()} />
  if (isPending)
    return (
      <div className="space-y-4">
        <Skeleton className="h-32" />
        <Skeleton className="h-28" />
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      </div>
    )

  const delta = data.deltaFromLastMonth

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between rounded-xl bg-primary p-5 text-on-primary shadow-soft">
        <div>
          <p className="text-xs font-semibold opacity-85">Số ngày đã học trong tháng</p>
          <p className="mt-2 flex items-baseline gap-1.5">
            <span className="font-headline text-4xl font-bold">{data.daysAttended}</span>
            <span className="text-sm">ngày</span>
          </p>
          <p className="mt-2 text-xs opacity-80">
            {delta === 0 ? 'Bằng tháng trước' : `${delta > 0 ? 'Tăng' : 'Giảm'} ${Math.abs(delta)} buổi so với tháng trước`}
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-on-primary/15">
          <Icon name="event_available" className="text-2xl" />
        </div>
      </div>

      <Card className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-on-surface-variant">Tỷ lệ chuyên cần</span>
          <span className="rounded-lg bg-primary-fixed px-2.5 py-1 text-xs font-bold text-on-primary-fixed-variant">
            {rateLabel(data.attendanceRate)}
          </span>
        </div>
        <p className="flex items-baseline gap-2">
          <span className="font-headline text-3xl font-bold text-on-surface">{data.attendanceRate}%</span>
          <span className="text-xs text-on-surface-variant">
            ({data.attendedSessions}/{data.expectedSessions} buổi dự kiến)
          </span>
        </p>
        <div
          className="h-2 overflow-hidden rounded-full bg-surface-container"
          role="progressbar"
          aria-valuenow={data.attendanceRate}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${data.attendanceRate}%` }} />
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <MiniStat icon="person" iconClass="bg-tertiary-fixed text-on-tertiary-fixed-variant" label="Số buổi Học 1:1" value={data.privateSessions} />
        <MiniStat icon="groups" iconClass="bg-primary-fixed text-on-primary-fixed-variant" label="Lớp Thường" value={data.groupSessions} />
      </div>
    </div>
  )
}

function MiniStat({ icon, iconClass, label, value }: { icon: string; iconClass: string; label: string; value: number }) {
  return (
    <div className="space-y-3 rounded-xl bg-surface-container-low p-5">
      <div className={`flex h-8 w-8 items-center justify-center rounded-full ${iconClass}`}>
        <Icon name={icon} className="text-lg" />
      </div>
      <div>
        <p className="text-xs text-on-surface-variant">{label}</p>
        <p className="mt-1 flex items-baseline gap-1">
          <span className="font-headline text-2xl font-bold text-on-surface">{value}</span>
          <span className="text-xs text-on-surface-variant">buổi</span>
        </p>
      </div>
    </div>
  )
}
