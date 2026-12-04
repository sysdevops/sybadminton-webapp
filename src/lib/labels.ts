import type { Tone } from '@/components/ui/Pill'
import type { AssistantStatus, AttendanceStatus, CheckInRule, ClassType, LeaveNoticeHours, RoleKey } from '@/types'

export const classTypeMeta: Record<ClassType, { label: string; tone: Tone }> = {
  group: { label: 'Lớp Thường', tone: 'secondary' },
  private: { label: '1:1 (Kèm riêng)', tone: 'tertiary' },
  private_advanced: { label: '1:1 (Nâng cao)', tone: 'tertiary' },
}

export const assistantStatusMeta: Record<AssistantStatus, { label: string; tone: Tone }> = {
  available: { label: 'Sẵn sàng', tone: 'primary' },
  teaching: { label: 'Đang đứng lớp', tone: 'tertiary' },
  off: { label: 'Nghỉ', tone: 'secondary' },
}

export const attendanceStatusMeta: Record<AttendanceStatus, { label: string; tone: Tone }> = {
  checked_in: { label: 'Đã Check-in', tone: 'primary' },
  not_arrived: { label: 'Chưa đến', tone: 'tertiary' },
  on_leave: { label: 'Xin nghỉ phép', tone: 'error' },
}

export const checkInRuleOptions: { value: CheckInRule; label: string }[] = [
  { value: 'before_15', label: '15 phút trước ca tập' },
  { value: 'before_30', label: '30 phút trước ca tập' },
  { value: 'late_10', label: 'Cho phép check-in muộn tối đa 10 phút' },
]

export const leaveNoticeOptions: { value: LeaveNoticeHours; label: string }[] = [
  { value: 4, label: 'Trước 4 giờ so với giờ tập' },
  { value: 12, label: 'Trước 12 giờ so với giờ tập' },
  { value: 24, label: 'Trước 24 giờ so với giờ tập' },
]

export const roleTone: Record<RoleKey, string> = {
  admin: 'bg-primary text-on-primary',
  operator: 'bg-tertiary text-on-tertiary',
  student: 'bg-secondary text-on-secondary',
}
