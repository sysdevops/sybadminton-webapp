import { clsx } from 'clsx'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { Button } from '@/components/ui/Button'
import { Field, Select, TextInput } from '@/components/ui/Field'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/ui/Reveal'
import { coaches, programs, scheduleSlots, testimonials, type Coach } from '@/features/landing/data'
import { useToast } from '@/providers/ToastProvider'
import { paths } from '@/routes/paths'

/** Khung nội dung tràn toàn màn hình, chỉ chừa lề hai bên */
const wrap = 'w-full px-4 sm:px-6 lg:px-10'

const stats = [
  { value: '8+', label: 'Năm giảng dạy' },
  { value: '500+', label: 'Học viên đã học' },
  { value: '6', label: 'Sân tiêu chuẩn' },
  { value: '4.9/5', label: 'Đánh giá học viên' },
]

const reasons = [
  { icon: 'menu_book', title: 'Giáo trình theo cấp độ', text: 'Lộ trình rõ ràng từ cầm vợt đến thi đấu, kiểm tra trình độ mỗi tháng.' },
  { icon: 'groups', title: 'Lớp nhỏ, kèm sát', text: 'Tối đa 6 học viên một HLV để ai cũng được sửa động tác.' },
  { icon: 'workspace_premium', title: 'HLV có chứng chỉ', text: 'Đội ngũ từng thi đấu chuyên nghiệp, có chứng chỉ huấn luyện.' },
  { icon: 'smartphone', title: 'Điểm danh & theo dõi online', text: 'Check-in, xem lịch, xin nghỉ và theo dõi tiến độ ngay trên web.' },
]

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-on-surface md:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-on-surface-variant">{text}</p>}
    </Reveal>
  )
}

function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={clsx('py-16 md:py-24', className)}>
      <div className={wrap}>{children}</div>
    </section>
  )
}

/** Sân cầu lông nhìn từ trên xuống, có quả cầu bay qua lưới */
function CourtIllustration() {
  return (
    <div className="relative">
      <div className="rounded-2xl bg-primary-container/60 p-4 shadow-soft ring-1 ring-outline-variant/40 md:p-6">
        <svg viewBox="0 0 440 240" className="w-full" role="img" aria-label="Minh hoạ sân cầu lông">
          <rect x="10" y="10" width="420" height="220" rx="6" className="fill-primary/15" />
          <g className="stroke-on-surface/70" strokeWidth="2" fill="none">
            <rect x="20" y="20" width="400" height="200" />
            <line x1="20" y1="36" x2="420" y2="36" />
            <line x1="20" y1="204" x2="420" y2="204" />
            <line x1="44" y1="20" x2="44" y2="220" />
            <line x1="396" y1="20" x2="396" y2="220" />
            <line x1="160" y1="20" x2="160" y2="220" />
            <line x1="280" y1="20" x2="280" y2="220" />
            <line x1="20" y1="120" x2="160" y2="120" />
            <line x1="280" y1="120" x2="420" y2="120" />
          </g>
          {/* Lưới */}
          <line x1="220" y1="8" x2="220" y2="232" className="stroke-tertiary" strokeWidth="4" strokeDasharray="2 4" />
          {/* Vị trí người chơi */}
          <circle cx="90" cy="160" r="9" className="fill-primary" />
          <circle cx="350" cy="80" r="9" className="fill-tertiary" />
          {/* Quả cầu bay */}
          <path id="shuttle-arc" d="M 98 150 Q 220 -10 342 88" fill="none" className="stroke-primary/40" strokeDasharray="4 6" />
          <g>
            <circle r="6" className="fill-on-surface" />
            <path d="M -6 -3 L -16 -7 L -16 7 L -6 3 Z" className="fill-on-surface/60" />
            <animateMotion dur="2.6s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1">
              <mpath href="#shuttle-arc" />
            </animateMotion>
          </g>
        </svg>
      </div>

      <div className="animate-float absolute -left-3 -top-5 flex items-center gap-2 rounded-xl bg-surface-container-lowest px-3 py-2 text-sm font-semibold shadow-soft ring-1 ring-outline-variant/40 md:-left-6">
        <Icon name="local_fire_department" className="text-tertiary" filled />
        Lớp tối nay còn 2 chỗ
      </div>
      <div
        className="animate-float absolute -bottom-5 -right-2 flex items-center gap-2 rounded-xl bg-surface-container-lowest px-3 py-2 text-sm font-semibold shadow-soft ring-1 ring-outline-variant/40 md:-right-6"
        style={{ animationDelay: '1.5s' }}
      >
        <Icon name="star" className="text-tertiary" filled />
        4.9 từ 200+ đánh giá
      </div>
    </div>
  )
}

const toneClass: Record<Coach['tone'], string> = {
  primary: 'bg-primary text-on-primary',
  tertiary: 'bg-tertiary text-on-tertiary',
  secondary: 'bg-secondary text-on-secondary',
}

function CoachCard({ coach, delay }: { coach: Coach; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col rounded-2xl bg-surface-container-lowest p-6 shadow-soft ring-1 ring-outline-variant/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-primary/40">
        <div className="flex items-center gap-4">
          {coach.photo ? (
            <img src={coach.photo} alt={coach.name} className="h-16 w-16 rounded-2xl object-cover" />
          ) : (
            <div
              className={clsx(
                'flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold transition-transform duration-300 group-hover:scale-105',
                toneClass[coach.tone],
              )}
            >
              {coach.initials}
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-on-surface">{coach.name}</h3>
            <p className="text-sm text-primary">{coach.role}</p>
            <p className="text-xs text-on-surface-variant">{coach.years} năm kinh nghiệm</p>
          </div>
        </div>

        <ul className="mt-5 space-y-2 text-sm text-on-surface-variant">
          {coach.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <Icon name="check_circle" className="mt-0.5 text-base text-primary" filled />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {coach.specialties.map((s) => (
            <span key={s} className="rounded-full bg-surface-container px-2.5 py-1 text-xs font-medium text-on-surface-variant">
              {s}
            </span>
          ))}
        </div>

        <blockquote className="mt-auto border-l-2 border-primary/50 pt-5 pl-3 text-sm italic text-on-surface-variant">
          “{coach.quote}”
        </blockquote>
      </article>
    </Reveal>
  )
}

function RegisterForm() {
  const { notify } = useToast()
  const [form, setForm] = useState({ name: '', phone: '', program: programs[0].name })

  // TODO: gửi đăng ký lên backend khi có API
  const submit = (e: FormEvent) => {
    e.preventDefault()
    notify(`Đã nhận đăng ký học thử ${form.program}. Lớp sẽ gọi lại cho bạn sớm!`)
    setForm((f) => ({ ...f, name: '', phone: '' }))
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl bg-surface-container-lowest p-6 shadow-soft ring-1 ring-outline-variant/40 md:p-8">
      <h3 className="text-xl font-bold text-on-surface">Đăng ký học thử miễn phí</h3>
      <p className="text-sm text-on-surface-variant">Để lại thông tin, HLV sẽ liên hệ xếp buổi học thử phù hợp với bạn.</p>
      <Field label="Họ và tên">
        <TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nguyễn Văn A" />
      </Field>
      <Field label="Số điện thoại">
        <TextInput
          required
          type="tel"
          inputMode="tel"
          pattern="[0-9 +]{9,13}"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="09xx xxx xxx"
        />
      </Field>
      <Field label="Khoá học quan tâm">
        <Select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })}>
          {programs.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </Select>
      </Field>
      <Button type="submit" size="md" icon="send" className="w-full py-3">
        Gửi đăng ký
      </Button>
    </form>
  )
}

export default function LandingPage() {
  const { hash } = useLocation()

  // Cuộn tới section khi bấm menu (/#khoa-hoc…)
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
  }, [hash])

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-surface-container-low">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[24rem] w-[24rem] rounded-full bg-tertiary/10 blur-3xl" />
        <div className={clsx(wrap, 'relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2')}>
          <div className="stagger space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-fixed px-3 py-1 text-sm font-semibold text-on-primary-fixed-variant">
              <Icon name="sports_tennis" className="text-base" />
              Lớp cầu lông cho người mới &amp; nâng cao
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-on-surface md:text-5xl xl:text-6xl">
              Học cầu lông bài bản,
              <br />
              <span className="text-primary">ra sân tự tin.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
              SY Badminton Academy dạy cầu lông cho người đi làm, sinh viên và thiếu nhi. Lớp nhỏ, HLV kèm sát, lịch học
              buổi tối và cuối tuần.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to={{ hash: 'lien-he' }}>
                <Button size="md" icon="event_available" className="px-6 py-3 text-base">
                  Học thử miễn phí
                </Button>
              </Link>
              <Link to={{ hash: 'khoa-hoc' }}>
                <Button size="md" variant="tonal" icon="arrow_forward" className="px-6 py-3 text-base">
                  Xem khoá học
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {coaches.map((c) => (
                  <span
                    key={c.name}
                    className={clsx(
                      'flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ring-2 ring-surface-container-low',
                      toneClass[c.tone],
                    )}
                  >
                    {c.initials}
                  </span>
                ))}
              </div>
              <p className="text-sm text-on-surface-variant">
                <b className="text-on-surface">4 HLV</b> đang nhận học viên tháng này
              </p>
            </div>
          </div>
          <div className="animate-pop-in px-4 md:px-8" style={{ animationDelay: '150ms' }}>
            <CourtIllustration />
          </div>
        </div>

        {/* Số liệu */}
        <div className="border-y border-outline-variant/40 bg-surface-container-lowest/60">
          <div className={clsx(wrap, 'grid grid-cols-2 gap-6 py-8 md:grid-cols-4')}>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="text-center">
                <p className="text-3xl font-extrabold text-primary md:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-on-surface-variant">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GIỚI THIỆU */}
      <Section id="gioi-thieu">
        <SectionTitle
          eyebrow="Vì sao chọn SY"
          title="Một lớp học nghiêm túc nhưng vui"
          text="Chúng tôi tin ai cũng chơi cầu lông hay được nếu tập đúng cách và đều đặn."
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <div className="h-full rounded-2xl bg-surface-container-low p-6 ring-1 ring-outline-variant/40 transition-all duration-300 hover:-translate-y-1 hover:bg-surface-container">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed text-on-primary-fixed-variant">
                  <Icon name={r.icon} className="text-2xl" />
                </div>
                <h3 className="font-bold text-on-surface">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* HUẤN LUYỆN VIÊN */}
      <Section id="huan-luyen-vien" className="bg-surface-container-low">
        <SectionTitle
          eyebrow="Đội ngũ giảng dạy"
          title="Gặp các huấn luyện viên"
          text="Mỗi HLV phụ trách một nhóm trình độ để giáo án luôn sát với học viên."
        />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {coaches.map((c, i) => (
            <CoachCard key={c.name} coach={c} delay={i * 90} />
          ))}
        </div>
      </Section>

      {/* KHOÁ HỌC */}
      <Section id="khoa-hoc">
        <SectionTitle eyebrow="Khoá học & học phí" title="Chọn lớp phù hợp với bạn" text="Học phí đã bao gồm tiền sân và cầu tập." />
        <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {programs.map((p, i) => (
            <Reveal key={p.name} delay={i * 90} className="h-full">
              <div
                className={clsx(
                  'relative flex h-full flex-col rounded-2xl p-6 ring-1 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl',
                  p.featured
                    ? 'bg-primary text-on-primary ring-primary'
                    : 'bg-surface-container-lowest text-on-surface shadow-soft ring-outline-variant/40',
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 right-5 rounded-full bg-tertiary px-3 py-1 text-xs font-bold text-on-tertiary">
                    Đăng ký nhiều nhất
                  </span>
                )}
                <Icon name={p.icon} className={clsx('text-3xl', !p.featured && 'text-primary')} />
                <h3 className="mt-3 text-xl font-bold">{p.name}</h3>
                <p className={clsx('text-sm', p.featured ? 'opacity-85' : 'text-on-surface-variant')}>{p.level}</p>
                <p className="mt-4">
                  <span className="text-3xl font-extrabold">{p.price}</span>
                  <span className={clsx('text-sm', p.featured ? 'opacity-85' : 'text-on-surface-variant')}>{p.unit}</span>
                </p>
                <p className={clsx('text-sm', p.featured ? 'opacity-85' : 'text-on-surface-variant')}>{p.sessions}</p>
                <ul className="mt-5 mb-6 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Icon name="check" className={clsx('text-base', !p.featured && 'text-primary')} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to={{ hash: 'lien-he' }} className="mt-auto">
                  <span
                    className={clsx(
                      'flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95',
                      p.featured
                        ? 'bg-on-primary text-primary hover:opacity-90'
                        : 'bg-surface-container text-on-surface hover:bg-surface-container-high',
                    )}
                  >
                    Đăng ký học thử
                    <Icon name="arrow_forward" className="text-base" />
                  </span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* LỊCH TẬP */}
      <Section id="lich-tap" className="bg-surface-container-low">
        <SectionTitle eyebrow="Lịch tập" title="Khung giờ trong tuần" text="Sân SY – 6 sân thảm tiêu chuẩn, có chỗ gửi xe và phòng thay đồ." />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {scheduleSlots.map((d, i) => (
            <Reveal key={d.day} delay={i * 80}>
              <div className="h-full rounded-2xl bg-surface-container-lowest p-5 shadow-soft ring-1 ring-outline-variant/40">
                <p className="mb-3 flex items-center gap-2 font-bold text-on-surface">
                  <Icon name="calendar_month" className="text-xl text-primary" />
                  {d.day}
                </p>
                <ul className="space-y-2">
                  {d.slots.map((s) => (
                    <li key={s.time + s.name} className="flex items-center justify-between rounded-xl bg-surface-container px-3 py-2.5 text-sm">
                      <span className="font-medium text-on-surface">{s.time}</span>
                      <span className="rounded-full bg-primary-fixed px-2.5 py-0.5 text-xs font-semibold text-on-primary-fixed-variant">
                        {s.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CẢM NHẬN */}
      <Section id="cam-nhan">
        <SectionTitle eyebrow="Học viên nói gì" title="Cảm nhận sau khoá học" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="h-full rounded-2xl bg-surface-container-low p-6 ring-1 ring-outline-variant/40">
                <div className="mb-3 flex gap-0.5 text-tertiary">
                  {Array.from({ length: 5 }, (_, k) => (
                    <Icon key={k} name="star" className="text-lg" filled />
                  ))}
                </div>
                <blockquote className="leading-relaxed text-on-surface">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <b className="text-on-surface">{t.name}</b>
                  <span className="text-on-surface-variant"> · {t.info}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* LIÊN HỆ */}
      <Section id="lien-he" className="bg-header text-on-header">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-header-accent">Liên hệ</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Buổi đầu tiên miễn phí, chỉ cần mang giày.</h2>
            <p className="max-w-lg text-on-header-muted">
              Chưa biết chọn lớp nào? Đăng ký học thử, HLV sẽ kiểm tra trình độ và tư vấn lộ trình cho bạn.
            </p>
            <ul className="space-y-3 text-sm">
              {[
                { icon: 'location_on', text: '123 Đường Số 7, P. Bình Trị Đông B, Q. Bình Tân, TP.HCM' },
                { icon: 'call', text: '0909 123 456 (Zalo)' },
                { icon: 'schedule', text: 'Mở cửa 06:00 – 22:00 mỗi ngày' },
              ].map((c) => (
                <li key={c.icon} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                    <Icon name={c.icon} className="text-lg" />
                  </span>
                  {c.text}
                </li>
              ))}
            </ul>
            <Link
              to={paths.login}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-header-accent underline-offset-4 hover:underline"
            >
              Đã là học viên? Đăng nhập để điểm danh
              <Icon name="arrow_forward" className="text-base" />
            </Link>
          </Reveal>
          <Reveal delay={120} className="text-on-surface">
            <RegisterForm />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
