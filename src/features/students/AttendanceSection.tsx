import { clsx } from 'clsx'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Pill } from '@/components/ui/Pill'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States'
import { useAttendances, useCheckIn } from '@/hooks/useAttendance'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { timeRange } from '@/lib/format'
import { attendanceStatusMeta } from '@/lib/labels'
import { useToast } from '@/providers/ToastProvider'
import type { AttendanceRecord, AttendanceStatus } from '@/types'

const controlClass =
  'rounded-xl border border-outline-variant/60 bg-surface-container-lowest py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40'

function RowAction({ record }: { record: AttendanceRecord }) {
  const checkIn = useCheckIn()
  const { notify } = useToast()

  if (record.status === 'not_arrived') {
    return (
      <Button
        size="xs"
        loading={checkIn.isPending}
        onClick={() =>
          checkIn.mutate(record.id, {
            onSuccess: () => notify(`Đã check-in ${record.studentName}`),
            onError: (e) => notify(e.message, 'error'),
          })
        }
      >
        Check-in ngay
      </Button>
    )
  }
  if (record.status === 'on_leave') {
    // TODO: mở luồng xếp lịch bù khi có API
    return (
      <Button size="xs" variant="tonal" onClick={() => notify('Tính năng xếp lịch bù đang phát triển', 'info')}>
        Xếp lịch bù
      </Button>
    )
  }
  return (
    <Button size="xs" variant="tonal">
      Chi tiết
    </Button>
  )
}

export function AttendanceSection({ date }: { date: string }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<AttendanceStatus | 'all'>('all')
  const q = useDebouncedValue(search.trim(), 300)
  const { data, isPending, isError, error, refetch, isFetching } = useAttendances({ date, q, status })

  return (
    <section className="space-y-5">
      <SectionHeader
        icon="groups"
        iconTone="tertiary"
        title="Danh Sách Học Viên Đang Tham Gia"
        description="Điểm danh nhanh và cập nhật trạng thái học viên trong ca"
        actions={
          <>
            <div className="relative">
              <Icon
                name="search"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-on-surface-variant"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm mã HV hoặc họ tên..."
                aria-label="Tìm học viên"
                className={clsx(controlClass, 'w-60 pl-10 pr-4')}
              />
            </div>
            <select
              aria-label="Lọc trạng thái"
              value={status}
              onChange={(e) => setStatus(e.target.value as AttendanceStatus | 'all')}
              className={clsx(controlClass, 'px-4 pr-10')}
            >
              <option value="all">Tất cả trạng thái</option>
              {(Object.keys(attendanceStatusMeta) as AttendanceStatus[]).map((k) => (
                <option key={k} value={k}>
                  {attendanceStatusMeta[k].label}
                </option>
              ))}
            </select>
          </>
        }
      />

      <Card className={clsx('overflow-hidden transition-opacity', isFetching && !isPending && 'opacity-70')}>
        {isError ? (
          <div className="p-6">
            <ErrorState message={error.message} onRetry={() => refetch()} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface-container-low text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  <th className="px-6 py-4">Mã HV</th>
                  <th className="px-6 py-4">Họ tên học viên</th>
                  <th className="px-6 py-4">Hình thức</th>
                  <th className="px-6 py-4">Sân / Ca tập</th>
                  <th className="px-6 py-4">Trạng thái điểm danh</th>
                  <th className="px-6 py-4 text-right">Thao tác nhanh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 text-sm">
                {isPending
                  ? Array.from({ length: 4 }, (_, i) => (
                      <tr key={i}>
                        <td colSpan={6} className="px-6 py-3">
                          <Skeleton className="h-8" />
                        </td>
                      </tr>
                    ))
                  : data.map((r) => {
                      const meta = attendanceStatusMeta[r.status]
                      return (
                        <tr key={r.id} className="transition-colors hover:bg-surface-container-low/60">
                          <td className="px-6 py-4 font-mono font-semibold text-primary">{r.studentCode}</td>
                          <td className="px-6 py-4 font-bold text-on-surface">{r.studentName}</td>
                          <td className="px-6 py-4">
                            <Pill shape="md" tone={r.classType === 'group' ? 'secondary' : 'tertiary'}>
                              {r.classType === 'group' ? 'Thường' : '1:1'}
                            </Pill>
                          </td>
                          <td className="whitespace-nowrap px-6 py-4 text-on-surface-variant">
                            {r.courtName} • {timeRange(r.startTime, r.endTime, ' - ')}
                          </td>
                          <td className="px-6 py-4">
                            <Pill tone={meta.tone} dot className="font-bold">
                              {meta.label}
                            </Pill>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <RowAction record={r} />
                          </td>
                        </tr>
                      )
                    })}
              </tbody>
            </table>
            {!isPending && data.length === 0 && <EmptyState icon="person_search" message="Không tìm thấy học viên phù hợp." />}
          </div>
        )}
      </Card>
    </section>
  )
}
