import { clsx } from 'clsx'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { ErrorState } from '@/components/ui/States'
import { useAttendanceCalendar } from '@/hooks/useStudent'
import { pad2, toISODate } from '@/lib/format'
import type { CalendarDayStatus } from '@/types'

const WEEK_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

const statusClass: Record<CalendarDayStatus | 'none', string> = {
  attended: 'bg-primary text-on-primary',
  leave: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
  upcoming: 'bg-primary-fixed/60 text-on-primary-fixed-variant',
  none: 'bg-surface-container-low text-on-surface-variant',
}

const legend: { status: CalendarDayStatus; label: string; dot: string }[] = [
  { status: 'attended', label: 'Đã đi học', dot: 'bg-primary' },
  { status: 'leave', label: 'Nghỉ phép', dot: 'bg-tertiary-fixed' },
  { status: 'upcoming', label: 'Lịch tập sắp tới', dot: 'bg-primary-fixed border border-primary/40' },
]

interface Props {
  month: string // YYYY-MM
  onMonthChange: (delta: number) => void
}

export function AttendanceCalendar({ month, onMonthChange }: Props) {
  const { data, isPending, isError, error, refetch } = useAttendanceCalendar(month)
  const [y, m] = month.split('-').map(Number)
  const daysInMonth = new Date(y, m, 0).getDate()
  const leading = (new Date(y, m - 1, 1).getDay() + 6) % 7 // T2 là cột đầu
  const today = toISODate()
  const statusByDate = new Map(data?.days.map((d) => [d.date, d.status]))

  const navBtn =
    'flex h-9 w-9 items-center justify-center rounded-full bg-surface-container text-on-surface-variant transition-colors hover:bg-surface-container-high'

  return (
    <Card className="space-y-5 p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-headline text-xl font-bold text-on-surface">
            Lịch Điểm Danh Tháng {m}/{y}
          </h2>
          <p className="text-xs text-on-surface-variant">Theo dõi các buổi đã tập, nghỉ phép và lịch sắp tới</p>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Tháng trước" className={navBtn} onClick={() => onMonthChange(-1)}>
            <Icon name="chevron_left" className="text-xl" />
          </button>
          <button type="button" aria-label="Tháng sau" className={navBtn} onClick={() => onMonthChange(1)}>
            <Icon name="chevron_right" className="text-xl" />
          </button>
        </div>
      </div>

      {isError ? (
        <ErrorState message={error.message} onRetry={() => refetch()} />
      ) : (
        <div className="grid grid-cols-7 gap-2 text-center">
          {WEEK_HEADERS.map((h) => (
            <div key={h} className="pb-1 text-xs font-bold text-on-surface-variant">
              {h}
            </div>
          ))}
          {Array.from({ length: leading }, (_, i) => (
            <div key={`e${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1
            const date = `${month}-${pad2(day)}`
            const status = statusByDate.get(date) ?? 'none'
            const isToday = date === today
            return (
              <div
                key={date}
                aria-current={isToday ? 'date' : undefined}
                className={clsx(
                  'flex h-10 items-center justify-center rounded-lg text-sm font-semibold transition-colors',
                  isPending ? 'animate-pulse bg-surface-container-low text-on-surface-variant/50' : statusClass[status],
                  isToday && 'ring-2 ring-primary ring-offset-1 ring-offset-surface-container-lowest',
                )}
              >
                {day}
              </div>
            )
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-5 text-xs text-on-surface-variant">
        {legend.map((l) => (
          <span key={l.status} className="flex items-center gap-1.5">
            <span className={clsx('h-2.5 w-2.5 rounded-full', l.dot)} />
            {l.label}
          </span>
        ))}
      </div>
    </Card>
  )
}
