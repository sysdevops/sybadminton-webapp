import type {
  AttendanceCalendar,
  AttendanceCalendarDay,
  StudentCheckInPayload,
  StudentMonthStats,
  TodayCheckIn,
} from '@/types'
import { pad2, toISODate } from '@/lib/format'
import { MockHttpError, type MockRoute } from './types'

/** Lịch học cố định của học viên mẫu: T2, T3, T5, T6, T7 (0 = CN) */
const TRAINING_WEEKDAYS = new Set([1, 2, 4, 5, 6])
const today = toISODate()
let todayCheckIn: TodayCheckIn = { date: today, checkedIn: false }

function buildCalendar(month: string): AttendanceCalendarDay[] {
  const [y, m] = month.split('-').map(Number)
  const daysInMonth = new Date(y, m, 0).getDate()
  const days: AttendanceCalendarDay[] = []
  let trainingIndex = 0
  for (let d = 1; d <= daysInMonth; d++) {
    const date = `${y}-${pad2(m)}-${pad2(d)}`
    if (!TRAINING_WEEKDAYS.has(new Date(y, m - 1, d).getDay())) continue
    trainingIndex++
    if (date > today) days.push({ date, status: 'upcoming' })
    else if (date === today) days.push({ date, status: todayCheckIn.checkedIn ? 'attended' : 'upcoming' })
    // Mỗi tháng nghỉ phép 1 buổi (buổi thứ 5)
    else days.push({ date, status: trainingIndex === 5 ? 'leave' : 'attended' })
  }
  return days
}

function buildStats(month: string): StudentMonthStats {
  const days = buildCalendar(month)
  const attended = days.filter((d) => d.status === 'attended').length
  const expected = days.filter((d) => d.date <= today).length
  const privateSessions = Math.round(attended * 0.4)
  return {
    month,
    daysAttended: attended,
    deltaFromLastMonth: 2,
    attendedSessions: attended,
    expectedSessions: expected,
    attendanceRate: expected ? Math.round((attended / expected) * 100) : 0,
    privateSessions,
    groupSessions: attended - privateSessions,
  }
}

export const studentRoutes: MockRoute[] = [
  {
    method: 'GET',
    path: '/me/attendance/calendar',
    handler: ({ query }): AttendanceCalendar => {
      const month = query.month ?? today.slice(0, 7)
      return { month, days: buildCalendar(month) }
    },
  },
  {
    method: 'GET',
    path: '/me/attendance/stats',
    handler: ({ query }) => buildStats(query.month ?? today.slice(0, 7)),
  },
  { method: 'GET', path: '/me/check-in/today', handler: () => todayCheckIn },
  {
    method: 'POST',
    path: '/me/check-in',
    handler: ({ body }) => {
      const p = body as StudentCheckInPayload
      if (todayCheckIn.checkedIn) throw new MockHttpError(409, 'Bạn đã điểm danh hôm nay')
      if (!p?.classType || !p.studentCount) throw new MockHttpError(422, 'Thiếu hình thức học hoặc số lượng học viên')
      todayCheckIn = { date: today, checkedIn: true, checkedInAt: new Date().toISOString(), ...p }
      return todayCheckIn
    },
  },
]
