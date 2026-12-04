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
