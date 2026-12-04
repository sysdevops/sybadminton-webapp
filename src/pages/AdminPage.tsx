import { KpiCards } from '@/features/dashboard/KpiCards'
import { ScheduleSection } from '@/features/schedule/ScheduleSection'
import { SettingsSection } from '@/features/settings/SettingsSection'
import { AttendanceSection } from '@/features/students/AttendanceSection'
import { toISODate, weekdayVi } from '@/lib/format'

export default function AdminPage() {
  const date = toISODate()

  return (
    <>
      <section className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3 py-1 text-xs font-semibold text-on-primary-fixed-variant">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span>Hệ thống Điều phối Trực tiếp • Hôm nay, {weekdayVi()}</span>
          </div>
          <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface md:text-4xl">
            Quản trị &amp; Điều phối Sân tập
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant">
            Theo dõi lịch dạy theo sân, điều phối trợ giảng hỗ trợ, điểm danh học viên và thiết lập cấu hình vận hành
            của SY Badminton Academy.
          </p>
        </div>
        <KpiCards date={date} />
      </section>

      <ScheduleSection date={date} />
      <AttendanceSection date={date} />
      <SettingsSection />
    </>
  )
}
