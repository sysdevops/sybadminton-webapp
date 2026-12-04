import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Field'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States'
import { useCourts, useSessions } from '@/hooks/useSchedule'
import { CreateSessionModal } from './CreateSessionModal'
import { SessionCard } from './SessionCard'

export function ScheduleSection({ date }: { date: string }) {
  const [courtId, setCourtId] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const courts = useCourts()
  const sessions = useSessions({ date, courtId: courtId || undefined })

  return (
    <section className="space-y-5">
      <SectionHeader
        icon="calendar_today"
        title="Lịch Dạy & Thông Tin Trợ Giảng Hỗ Trợ"
        description="Phân bổ HLV chính và trợ giảng theo từng sân trong ngày"
        actions={
          <>
            <Select
              aria-label="Lọc theo sân"
              value={courtId}
              onChange={(e) => setCourtId(e.target.value)}
              className="w-auto! rounded-xl! border-0 bg-surface-container font-semibold"
            >
              <option value="">Tất cả sân</option>
              {courts.data?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
            <Button icon="add" onClick={() => setModalOpen(true)}>
              Điều phối ca mới
            </Button>
          </>
        }
      />

      {sessions.isPending ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      ) : sessions.isError ? (
        <ErrorState message={sessions.error.message} onRetry={() => sessions.refetch()} />
      ) : sessions.data.length === 0 ? (
        <EmptyState icon="event_busy" message="Chưa có ca dạy nào cho bộ lọc này." />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {sessions.data.map((s, i) => (
            <SessionCard key={s.id} session={s} index={i} />
          ))}
        </div>
      )}

      <CreateSessionModal open={modalOpen} date={date} onClose={() => setModalOpen(false)} />
    </section>
  )
}
