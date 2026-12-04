import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { useToast } from '@/providers/ToastProvider'

const actions = [
  {
    key: 'leave',
    icon: 'event_busy',
    iconClass: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
    title: 'Đăng ký nghỉ phép',
    desc: 'Báo nghỉ trước buổi tập để được bảo lưu buổi học.',
  },
  {
    key: 'swap',
    icon: 'swap_horiz',
    iconClass: 'bg-primary-fixed text-on-primary-fixed-variant',
    title: 'Đổi ca tập',
    desc: 'Chuyển sang khung giờ hoặc ngày tập khác trong tuần.',
  },
  {
    key: 'request',
    icon: 'add_circle',
    iconClass: 'bg-secondary-container text-on-secondary-container',
    title: 'Request học buổi',
    desc: 'Đăng ký học thêm hoặc học bù vào lịch trống của sân.',
  },
] as const

export function QuickActions() {
  const { notify } = useToast()

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-headline text-2xl font-bold text-on-surface">Tác Vụ Nhanh</h2>
        <p className="text-sm text-on-surface-variant">Quản lý lịch tập linh hoạt chỉ với một chạm</p>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {actions.map((a) => (
          <button
            key={a.key}
            type="button"
            // TODO: mở form tương ứng khi có API
            onClick={() => notify(`Tính năng "${a.title}" đang phát triển`, 'info')}
            className="group text-left"
          >
            <Card className="flex h-full items-start gap-4 p-5 transition-transform group-hover:-translate-y-0.5">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${a.iconClass}`}>
                <Icon name={a.icon} className="text-xl" />
              </div>
              <div>
                <h3 className="font-headline text-lg font-bold text-on-surface">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">{a.desc}</p>
              </div>
            </Card>
          </button>
        ))}
      </div>
    </section>
  )
}
