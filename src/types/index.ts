// ===== Domain types — khớp với contract API backend =====

export type ID = string

export interface Court {
  id: ID
  name: string
  isVip: boolean
  status: 'active' | 'maintenance'
}

export type ClassType = 'group' | 'private' | 'private_advanced'

export type AssistantStatus = 'available' | 'teaching' | 'off'

export interface PersonRef {
  id: ID
  name: string
}

export interface Assistant extends PersonRef {
  status: AssistantStatus
}

export interface TeachingSession {
  id: ID
  date: string // YYYY-MM-DD
  court: Pick<Court, 'id' | 'name' | 'isVip'>
  startTime: string // HH:mm
  endTime: string // HH:mm
  title: string
  classType: ClassType
  headCoach: PersonRef
  capacity: number
  students: PersonRef[]
  assistant: (PersonRef & { task: string; status: AssistantStatus }) | null
}

export interface CreateSessionPayload {
  date: string
  courtId: ID
  startTime: string
  endTime: string
  title: string
  classType: ClassType
  headCoachId: ID
  assistantId?: ID
  assistantTask?: string
  capacity: number
}

export type AttendanceStatus = 'checked_in' | 'not_arrived' | 'on_leave'

export interface AttendanceRecord {
  id: ID
  studentCode: string
  studentName: string
  classType: 'group' | 'private'
  courtName: string
  startTime: string
  endTime: string
  status: AttendanceStatus
}

export interface AttendanceQuery {
  date?: string
  q?: string
  status?: AttendanceStatus | 'all'
}

export interface DashboardSummary {
  sessionsToday: number
  assistantsOnDuty: number
  checkedIn: number
  totalStudents: number
  occupancyRate: number // 0..100
  activeCourts: number
}

export interface CourtSettings {
  autoBooking: boolean
  sessionDurationMinutes: number
  openingHours: string
  maxStudentsPerCourt: number
}

export type CheckInRule = 'before_15' | 'before_30' | 'late_10'
export type LeaveNoticeHours = 4 | 12 | 24

export interface PolicySettings {
  checkInRule: CheckInRule
  leaveNoticeHours: LeaveNoticeHours
}

export interface SystemSettings {
  courts: CourtSettings
  policy: PolicySettings
}

export type RoleKey = 'admin' | 'operator' | 'student'

export interface Role {
  key: RoleKey
  label: string
  title: string
  description: string
}

export interface AuthUser {
  id: ID
  name: string
  role: RoleKey
}

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  user: AuthUser
}

/** Dạng lỗi chuẩn hoá từ API */
export interface ApiErrorBody {
  message: string
  code?: string
  details?: unknown
}

// ===== Học viên (trang chủ) =====

export type CalendarDayStatus = 'attended' | 'leave' | 'upcoming'

export interface AttendanceCalendarDay {
  date: string // YYYY-MM-DD
  status: CalendarDayStatus
}

export interface AttendanceCalendar {
  month: string // YYYY-MM
  days: AttendanceCalendarDay[] // chỉ các ngày có sự kiện
}

export interface StudentMonthStats {
  month: string
  daysAttended: number
  deltaFromLastMonth: number
  attendedSessions: number
  expectedSessions: number
  attendanceRate: number // 0..100
  privateSessions: number
  groupSessions: number
}

export interface TodayCheckIn {
  date: string
  checkedIn: boolean
  checkedInAt?: string
  classType?: 'group' | 'private'
  studentCount?: number
}

export interface StudentCheckInPayload {
  classType: 'group' | 'private'
  studentCount: number
}
