export const pad2 = (n: number) => n.toString().padStart(2, '0')

/** "2026-12-04" theo giờ địa phương */
export const toISODate = (d: Date = new Date()) =>
  `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy']
export const weekdayVi = (d: Date = new Date()) => WEEKDAYS[d.getDay()]

export const timeRange = (start: string, end: string, sep = ' – ') => `${start}${sep}${end}`

/** "Lê Hoàng Nam" -> "LH" (chữ cái đầu của họ + tên đệm đầu tiên) */
export const initials = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

/** "Thứ Tư, 14 Tháng 5, 2025" */
export const longDateVi = (d: Date = new Date()) =>
  `${weekdayVi(d)}, ${d.getDate()} Tháng ${d.getMonth() + 1}, ${d.getFullYear()}`

/** "2025-05" */
export const toISOMonth = (d: Date = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`

export const shiftMonth = (month: string, delta: number) => {
  const [y, m] = month.split('-').map(Number)
  return toISOMonth(new Date(y, m - 1 + delta, 1))
}
