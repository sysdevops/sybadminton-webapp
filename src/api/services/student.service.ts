import { http } from '../client'
import type { AttendanceCalendar, StudentCheckInPayload, StudentMonthStats, TodayCheckIn } from '@/types'

/** API cho học viên đang đăng nhập (/me/...) */
export const studentService = {
  getCalendar: (month: string) =>
    http.get<AttendanceCalendar>('/me/attendance/calendar', { params: { month } }).then((r) => r.data),
  getStats: (month: string) =>
    http.get<StudentMonthStats>('/me/attendance/stats', { params: { month } }).then((r) => r.data),
  getTodayCheckIn: () => http.get<TodayCheckIn>('/me/check-in/today').then((r) => r.data),
  checkIn: (payload: StudentCheckInPayload) => http.post<TodayCheckIn>('/me/check-in', payload).then((r) => r.data),
}
