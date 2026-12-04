import type { AttendanceQuery } from '@/types'
import type { SessionQuery } from './services/schedule.service'

/** Tập trung query keys để invalidate nhất quán */
export const queryKeys = {
  auth: { me: ['auth', 'me'] as const },
  dashboard: { summary: (date: string) => ['dashboard', 'summary', date] as const, all: ['dashboard'] as const },
  courts: ['courts'] as const,
  coaches: ['coaches'] as const,
  assistants: ['assistants'] as const,
  sessions: { list: (q: SessionQuery) => ['sessions', q] as const, all: ['sessions'] as const },
  attendances: { list: (q: AttendanceQuery) => ['attendances', q] as const, all: ['attendances'] as const },
  settings: { all: ['settings'] as const, roles: ['settings', 'roles'] as const },
}
