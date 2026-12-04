import type {
  AttendanceStatus,
  CourtSettings,
  CreateSessionPayload,
  DashboardSummary,
  LoginPayload,
  LoginResponse,
  PolicySettings,
  TeachingSession,
} from '@/types'
import { toISODate } from '@/lib/format'
import * as db from './db'
import { studentRoutes } from './student'
import { MockHttpError, type MockRoute } from './types'

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase()

export const routes: MockRoute[] = [
  // ---------- Auth ----------
  {
    method: 'POST',
    path: '/auth/login',
    handler: ({ body }): LoginResponse => {
      const { username, password } = body as LoginPayload
      if (!username || !password) throw new MockHttpError(400, 'Vui lòng nhập tài khoản và mật khẩu')
      return { accessToken: `mock-token-${Date.now()}`, user: { id: 'u1', name: username, role: 'admin' } }
    },
  },
  {
    method: 'GET',
    path: '/auth/me',
    handler: ({ headers }) => {
      if (!headers.Authorization) throw new MockHttpError(401, 'Chưa đăng nhập')
      return { id: 'u1', name: 'admin', role: 'admin' }
    },
  },

  // ---------- Dashboard ----------
  {
    method: 'GET',
    path: '/dashboard/summary',
    handler: ({ query }): DashboardSummary => {
      const date = query.date ?? toISODate()
      const list = db.sessions.filter((s) => s.date === date)
      const checkedIn = db.attendances.filter((a) => a.status === 'checked_in').length
      // Số liệu tổng hợp giả lập: cộng thêm các ca/học viên ngoài danh sách mẫu
      return {
        sessionsToday: 9 + list.length,
        assistantsOnDuty: db.assistants.length,
        checkedIn: 16 + checkedIn,
        totalStudents: 24,
        occupancyRate: 92,
        activeCourts: db.courts.filter((c) => c.status === 'active').length,
      }
    },
  },

  // ---------- Courts / People ----------
  { method: 'GET', path: '/courts', handler: () => db.courts },
  { method: 'GET', path: '/coaches', handler: () => db.coaches },
  { method: 'GET', path: '/assistants', handler: () => db.assistants },

  // ---------- Sessions ----------
  {
    method: 'GET',
    path: '/sessions',
    handler: ({ query }) =>
      db.sessions.filter(
        (s) => (!query.date || s.date === query.date) && (!query.courtId || s.court.id === query.courtId),
      ),
  },
  {
    method: 'POST',
    path: '/sessions',
    handler: ({ body }): TeachingSession => {
      const p = body as CreateSessionPayload
      const court = db.courts.find((c) => c.id === p.courtId)
      const coach = db.coaches.find((c) => c.id === p.headCoachId)
      if (!court || !coach) throw new MockHttpError(422, 'Sân hoặc HLV không hợp lệ')
      if (p.startTime >= p.endTime) throw new MockHttpError(422, 'Giờ kết thúc phải sau giờ bắt đầu')
      const assistant = db.assistants.find((a) => a.id === p.assistantId)
      const session: TeachingSession = {
        id: `s${Date.now()}`,
        date: p.date,
        court: { id: court.id, name: court.name, isVip: court.isVip },
        startTime: p.startTime,
        endTime: p.endTime,
        title: p.title,
        classType: p.classType,
        headCoach: coach,
        capacity: p.capacity,
        students: [],
        assistant: assistant ? { ...assistant, task: p.assistantTask ?? '', status: 'available' } : null,
      }
      db.sessions.push(session)
      return session
    },
  },

  // ---------- Attendance ----------
  {
    method: 'GET',
    path: '/attendances',
    handler: ({ query }) => {
      const q = normalize(query.q ?? '')
      const status = query.status as AttendanceStatus | 'all' | undefined
      return db.attendances.filter(
        (a) =>
          (!q || normalize(`${a.studentCode} ${a.studentName}`).includes(q)) &&
          (!status || status === 'all' || a.status === status),
      )
    },
  },
  {
    method: 'POST',
    path: '/attendances/:id/check-in',
    handler: ({ params }) => {
      const rec = db.attendances.find((a) => a.id === params.id)
      if (!rec) throw new MockHttpError(404, 'Không tìm thấy học viên')
      rec.status = 'checked_in'
      return rec
    },
  },

  // ---------- Settings ----------
  { method: 'GET', path: '/settings', handler: () => db.settings },
  {
    method: 'PUT',
    path: '/settings/courts',
    handler: ({ body }) => {
      db.settings.courts = { ...db.settings.courts, ...(body as Partial<CourtSettings>) }
      return db.settings.courts
    },
  },
  {
    method: 'PUT',
    path: '/settings/policy',
    handler: ({ body }) => {
      db.settings.policy = { ...db.settings.policy, ...(body as Partial<PolicySettings>) }
      return db.settings.policy
    },
  },
  { method: 'GET', path: '/roles', handler: () => db.roles },

  // ---------- Học viên ----------
  ...studentRoutes,
]
