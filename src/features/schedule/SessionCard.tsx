import { clsx } from 'clsx'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Pill } from '@/components/ui/Pill'
import { initials, timeRange } from '@/lib/format'
import { assistantStatusMeta, classTypeMeta } from '@/lib/labels'
import type { TeachingSession } from '@/types'

const avatarTones = [
  'bg-tertiary-fixed text-on-tertiary-fixed',
  'bg-primary-fixed text-on-primary-fixed-variant',
  'bg-secondary-container text-on-secondary-container',
]

export function SessionCard({ session, index = 0 }: { session: TeachingSession; index?: number }) {
  const { court, classType, students, capacity, assistant } = session
  const isGroup = classType === 'group'
  const typeMeta = classTypeMeta[classType]

  return (
    <Card className={clsx('flex flex-col justify-between space-y-5 p-6', court.isVip && 'ring-1 ring-tertiary/30')}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={clsx(
              'rounded-lg px-3 py-1 text-xs font-bold tracking-wide',
              court.isVip ? 'bg-tertiary text-on-tertiary' : 'bg-primary text-on-primary',
            )}
          >
            {court.name}
          </span>
          <Pill tone={typeMeta.tone}>{isGroup ? `${typeMeta.label} (${students.length} HV)` : typeMeta.label}</Pill>
        </div>

        <div>
          <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-tertiary">
            <Icon name="schedule" className="text-base" />
            <span>{timeRange(session.startTime, session.endTime)}</span>
          </div>
          <h3 className="font-headline text-lg font-bold text-on-surface">{session.title}</h3>
        </div>

        <div className="space-y-2 rounded-xl bg-surface-container-low p-3.5">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="text-on-surface-variant">HLV Chính:</span>
            <span className="text-right font-bold text-on-surface">{session.headCoach.name}</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="text-on-surface-variant">{isGroup ? 'Sĩ số hiện tại:' : 'Học viên:'}</span>
            <span className="text-right font-semibold text-primary">
              {isGroup
                ? `${students.length} / ${capacity} học viên`
                : students[0]
                  ? `${students[0].name} (1:1)`
                  : 'Chưa xếp'}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-outline-variant/40 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Trợ giảng hỗ trợ</span>
          {assistant && (
            <Pill tone={assistantStatusMeta[assistant.status].tone} dot className="py-0.5! px-2.5!">
              {assistantStatusMeta[assistant.status].label}
            </Pill>
          )}
        </div>
        {assistant ? (
          <div className="flex items-start gap-3">
            <div
              className={clsx(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                avatarTones[index % avatarTones.length],
              )}
            >
              {initials(assistant.name)}
            </div>
            <div className="text-sm">
              <p className="font-bold text-on-surface">{assistant.name}</p>
              {assistant.task && (
                <p className="text-xs leading-relaxed text-on-surface-variant">Nhiệm vụ: {assistant.task}</p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-xs text-on-surface-variant">Chưa phân công trợ giảng.</p>
        )}
      </div>
    </Card>
  )
}
