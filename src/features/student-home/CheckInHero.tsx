import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Field, Select } from '@/components/ui/Field'
import { Icon } from '@/components/ui/Icon'
import { Skeleton } from '@/components/ui/States'
import { useStudentCheckIn, useTodayCheckIn } from '@/hooks/useStudent'
import { longDateVi } from '@/lib/format'
import { useToast } from '@/providers/ToastProvider'
import type { StudentCheckInPayload } from '@/types'

const STUDENT_COUNTS = [1, 2, 3, 4, 5, 6]

export function CheckInHero() {
  const today = useTodayCheckIn()
  const checkIn = useStudentCheckIn()
  const { notify } = useToast()
  const [form, setForm] = useState<StudentCheckInPayload>({ classType: 'group', studentCount: 4 })
  const done = today.data?.checkedIn ?? false

  const submit = () =>
    checkIn.mutate(form, {
      onSuccess: () => notify('Điểm danh thành công!'),
      onError: (e) => notify(e.message, 'error'),
    })

  return (
    <Card className="relative overflow-hidden p-6 md:p-8">
      {/* Mảng trang trí góc phải */}
      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-72 rotate-12 rounded-[3rem] bg-primary-fixed/40" />

      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_minmax(0,36rem)]">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-fixed px-3 py-1 text-xs font-semibold text-on-primary-fixed-variant">
            <Icon name="calendar_today" className="text-sm" />
            {longDateVi()}
          </span>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface">Check-in Điểm Danh Hôm Nay</h1>
          <p className="max-w-md text-sm leading-relaxed text-on-surface-variant">
            Chào bạn! Vui lòng chọn hình thức học và số lượng học viên trước khi xác nhận điểm danh buổi tập hôm nay.
          </p>
        </div>

        <div className="space-y-5 rounded-xl bg-surface-container-low p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Hình thức học">
              <Select
                value={form.classType}
                disabled={done}
                onChange={(e) => setForm((f) => ({ ...f, classType: e.target.value as StudentCheckInPayload['classType'] }))}
                className="rounded-xl! py-2.5"
              >
                <option value="group">Lớp Thường</option>
                <option value="private">Kèm riêng 1:1</option>
              </Select>
            </Field>
            <Field label="Số lượng học viên">
              <Select
                value={form.studentCount}
                disabled={done}
                onChange={(e) => setForm((f) => ({ ...f, studentCount: Number(e.target.value) }))}
                className="rounded-xl! py-2.5"
              >
                {STUDENT_COUNTS.map((n) => (
                  <option key={n} value={n}>
                    {n} học viên
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            {today.isPending ? (
              <Skeleton className="h-5 w-48" />
            ) : done ? (
              <span className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                <Icon name="check_circle" className="text-base" filled />
                Đã điểm danh
                {today.data?.checkedInAt &&
                  ` lúc ${new Date(today.data.checkedInAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`}
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm text-on-surface-variant">
                <Icon name="info" className="text-base" />
                Chưa điểm danh buổi hôm nay
              </span>
            )}
            <Button
              size="md"
              icon={done ? 'task_alt' : 'check_circle'}
              loading={checkIn.isPending}
              disabled={done || today.isPending}
              onClick={submit}
              className="px-6 py-3"
            >
              {done ? 'Đã Check-in' : 'Check-in Điểm Danh Ngay'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
