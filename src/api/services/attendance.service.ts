import { http } from '../client'
import type { AttendanceQuery, AttendanceRecord, ID } from '@/types'

export const attendanceService = {
  list: (query: AttendanceQuery) =>
    http.get<AttendanceRecord[]>('/attendances', { params: query }).then((r) => r.data),
  checkIn: (id: ID) => http.post<AttendanceRecord>(`/attendances/${id}/check-in`).then((r) => r.data),
}
