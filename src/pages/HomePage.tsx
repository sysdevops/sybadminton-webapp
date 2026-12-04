import { useState } from 'react'
import { AttendanceCalendar } from '@/features/student-home/AttendanceCalendar'
import { CheckInHero } from '@/features/student-home/CheckInHero'
import { QuickActions } from '@/features/student-home/QuickActions'
import { StudentStats } from '@/features/student-home/StudentStats'
import { shiftMonth, toISOMonth } from '@/lib/format'

/** Trang chủ Học viên */
export default function HomePage() {
  const [month, setMonth] = useState(toISOMonth)

  return (
    <>
      <CheckInHero />
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <AttendanceCalendar month={month} onMonthChange={(d) => setMonth((m) => shiftMonth(m, d))} />
        <StudentStats month={month} />
      </section>
      <QuickActions />
    </>
  )
}
