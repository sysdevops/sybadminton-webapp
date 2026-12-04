import { Link } from 'react-router'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { paths } from '@/routes/paths'

const shortcuts = [
  { to: paths.admin, icon: 'admin_panel_settings', title: 'Quản trị & Điều phối', desc: 'Lịch dạy, trợ giảng, điểm danh và cấu hình.' },
  { to: paths.schedule, icon: 'calendar_month', title: 'Lịch', desc: 'Xem lịch tập theo tuần và theo sân.' },
  { to: paths.stats, icon: 'monitoring', title: 'Thống kê', desc: 'Báo cáo chuyên cần và tỷ lệ lấp đầy.' },
  { to: paths.tuition, icon: 'payments', title: 'Học phí', desc: 'Theo dõi học phí và công nợ học viên.' },
]

export default function HomePage() {
  return (
    <>
      <section className="space-y-3">
        <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface md:text-4xl">
          Chào mừng đến SY Badminton Academy
        </h1>
        <p className="max-w-2xl text-on-surface-variant">Chọn một khu vực để bắt đầu.</p>
      </section>
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shortcuts.map((s) => (
          <Link key={s.to} to={s.to} className="group">
            <Card className="h-full space-y-3 p-6 transition-transform group-hover:-translate-y-0.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed text-on-primary-fixed-variant">
                <Icon name={s.icon} className="text-xl" />
              </div>
              <h2 className="font-headline text-lg font-bold text-on-surface">{s.title}</h2>
              <p className="text-sm text-on-surface-variant">{s.desc}</p>
            </Card>
          </Link>
        ))}
      </section>
    </>
  )
}
