export const paths = {
  home: '/',
  stats: '/thong-ke',
  schedule: '/lich',
  tuition: '/hoc-phi',
  admin: '/admin',
  contact: '/lien-he',
  login: '/dang-nhap',
} as const

export const mainNav = [
  { to: paths.home, label: 'Trang chủ' },
  { to: paths.stats, label: 'Thống kê' },
  { to: paths.schedule, label: 'Lịch' },
  { to: paths.tuition, label: 'Học phí' },
  { to: paths.admin, label: 'Admin' },
] as const
