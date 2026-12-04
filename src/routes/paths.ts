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

/** Menu khi chưa đăng nhập: các mục trên landing page */
export const landingNav = [
  { hash: 'gioi-thieu', label: 'Giới thiệu' },
  { hash: 'huan-luyen-vien', label: 'Huấn luyện viên' },
  { hash: 'khoa-hoc', label: 'Khoá học' },
  { hash: 'lich-tap', label: 'Lịch tập' },
  { hash: 'lien-he', label: 'Liên hệ' },
] as const
