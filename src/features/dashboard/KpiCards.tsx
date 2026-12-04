import { clsx } from 'clsx'
import type { ReactNode } from 'react'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/States'
import { useDashboardSummary } from '@/hooks/useDashboard'
import { pad2 } from '@/lib/format'

function Kpi({ label, value, valueClass, suffix }: { label: string; value: ReactNode; valueClass?: string; suffix: ReactNode }) {
  return (
    <Card className="flex flex-col justify-between p-4">
      <span className="text-xs font-semibold text-on-surface-variant">{label}</span>
      <div className="mt-2 flex items-baseline gap-2">
        <span className={clsx('font-headline text-2xl font-bold', valueClass)}>{value}</span>
        {suffix}
      </div>
    </Card>
  )
}

export function KpiCards({ date }: { date: string }) {
  const { data, isPending, isError } = useDashboardSummary(date)

  if (isPending || isError) {
    return (
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className={clsx('h-[84px] lg:w-32', isError && 'animate-none opacity-50')} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto">
      <Kpi
        label="Ca dạy hôm nay"
        value={data.sessionsToday}
        valueClass="text-primary"
        suffix={<span className="text-xs text-on-surface-variant">ca</span>}
      />
      <Kpi
        label="Trợ giảng trực"
        value={pad2(data.assistantsOnDuty)}
        valueClass="text-tertiary"
        suffix={<span className="text-xs font-semibold text-primary">Sẵn sàng</span>}
      />
      <Kpi
        label="Đã Check-in"
        value={data.checkedIn}
        valueClass="text-on-surface"
        suffix={<span className="text-xs text-on-surface-variant">/ {data.totalStudents} HV</span>}
      />
      <Kpi
        label="Tỷ lệ lấp đầy"
        value={`${data.occupancyRate}%`}
        valueClass="text-primary"
        suffix={<span className="text-xs font-semibold text-tertiary">{data.activeCourts} sân</span>}
      />
    </div>
  )
}
