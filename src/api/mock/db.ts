import type { AttendanceRecord, Court, PersonRef, Role, SystemSettings, TeachingSession } from '@/types'
import { toISODate } from '@/lib/format'

/** "Database" trong bộ nhớ cho chế độ mock. Reload trang sẽ reset. */
const today = toISODate()

export const courts: Court[] = [
  { id: 'c1', name: 'Sân 01', isVip: false, status: 'active' },
  { id: 'c2', name: 'Sân 02', isVip: false, status: 'active' },
  { id: 'c3', name: 'Sân VIP', isVip: true, status: 'active' },
]

export const coaches: PersonRef[] = [
  { id: 'hc1', name: 'HLV Nguyễn Minh Tuấn' },
  { id: 'hc2', name: 'HLV Trần Quốc Bảo' },
  { id: 'hc3', name: 'HLV Phạm Thanh Hằng' },
]

export const assistants: PersonRef[] = [
  { id: 'as1', name: 'Lê Hoàng Nam' },
  { id: 'as2', name: 'Võ Minh Thư' },
  { id: 'as3', name: 'Đặng Khoa Nguyên' },
  { id: 'as4', name: 'Bùi Thu Trang' },
  { id: 'as5', name: 'Hồ Đức Thịnh' },
]

const courtRef = (id: string) => {
  const c = courts.find((x) => x.id === id)!
  return { id: c.id, name: c.name, isVip: c.isVip }
}

export const sessions: TeachingSession[] = [
  {
    id: 's1',
    date: today,
    court: courtRef('c1'),
    startTime: '17:30',
    endTime: '19:00',
    title: 'Kỹ thuật Di chuyển & Phông cầu cơ bản',
    classType: 'group',
    headCoach: coaches[0],
    capacity: 6,
    students: [
      { id: 'st1', name: 'Nguyễn Hoàng Anh' },
      { id: 'st3', name: 'Trần Thảo Vy' },
      { id: 'st5', name: 'Lý Quốc Khánh' },
      { id: 'st6', name: 'Đỗ Mai Phương' },
      { id: 'st7', name: 'Vũ Tiến Dũng' },
      { id: 'st8', name: 'Châu Ngọc Hân' },
    ],
    assistant: { ...assistants[0], task: 'Nhặt cầu, chỉnh tư thế cầm vợt & hỗ trợ khởi động.', status: 'available' },
  },
  {
    id: 's2',
    date: today,
    court: courtRef('c2'),
    startTime: '18:00',
    endTime: '19:30',
    title: 'Chiến thuật Đánh đơn & Smash cầu',
    classType: 'private',
    headCoach: coaches[1],
    capacity: 1,
    students: [{ id: 'st2', name: 'Phạm Gia Huy' }],
    assistant: { ...assistants[1], task: 'Bắn cầu máy tập, ghi hình phân tích bước chân.', status: 'teaching' },
  },
  {
    id: 's3',
    date: today,
    court: courtRef('c3'),
    startTime: '19:00',
    endTime: '20:30',
    title: 'Phản xạ lưới & Phối hợp Đánh đôi',
    classType: 'private_advanced',
    headCoach: coaches[2],
    capacity: 1,
    students: [{ id: 'st4', name: 'Nguyễn Khánh Linh' }],
    assistant: { ...assistants[2], task: 'Đánh đối kháng mô phỏng, chuẩn bị nước & dụng cụ VIP.', status: 'available' },
  },
]

export const attendances: AttendanceRecord[] = [
  { id: 'a1', studentCode: 'SY-1042', studentName: 'Nguyễn Hoàng Anh', classType: 'group', courtName: 'Sân 01', startTime: '17:30', endTime: '19:00', status: 'checked_in' },
  { id: 'a2', studentCode: 'SY-1088', studentName: 'Phạm Gia Huy', classType: 'private', courtName: 'Sân 02', startTime: '18:00', endTime: '19:30', status: 'not_arrived' },
  { id: 'a3', studentCode: 'SY-1105', studentName: 'Trần Thảo Vy', classType: 'group', courtName: 'Sân 01', startTime: '17:30', endTime: '19:00', status: 'on_leave' },
  { id: 'a4', studentCode: 'SY-1120', studentName: 'Nguyễn Khánh Linh', classType: 'private', courtName: 'Sân VIP', startTime: '19:00', endTime: '20:30', status: 'checked_in' },
]

export const settings: SystemSettings = {
  courts: {
    autoBooking: true,
    sessionDurationMinutes: 90,
    openingHours: '06:00 – 22:00',
    maxStudentsPerCourt: 6,
  },
  policy: {
    checkInRule: 'before_15',
    leaveNoticeHours: 4,
  },
}

export const roles: Role[] = [
  { key: 'admin', label: 'Admin', title: 'Quản trị viên cấp cao', description: 'Toàn quyền cấu hình hệ thống, quản lý học phí, báo cáo doanh thu và phân quyền.' },
  { key: 'operator', label: 'Operator', title: 'Giáo viên / Trợ giảng', description: 'Xem lịch dạy, điểm danh học viên, cập nhật trạng thái sẵn sàng và ghi chú buổi tập.' },
  { key: 'student', label: 'Học viên', title: 'Tài khoản Học viên', description: 'Xem lịch học cá nhân, đăng ký xin nghỉ phép, theo dõi học phí và lịch sử tập luyện.' },
]
