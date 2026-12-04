/**
 * Nội dung landing page (dữ liệu MẪU).
 * Thay tên, ảnh, học phí… bằng thông tin thật của lớp trước khi chạy production.
 */

export interface Coach {
  name: string
  role: string
  initials: string
  /** Đường dẫn ảnh thật (vd: /coaches/son.jpg trong thư mục public). Bỏ trống sẽ hiện chữ viết tắt */
  photo?: string
  years: number
  tone: 'primary' | 'tertiary' | 'secondary'
  highlights: string[]
  specialties: string[]
  quote: string
}

export const coaches: Coach[] = [
  {
    name: 'Nguyễn Minh Sơn',
    role: 'Huấn luyện viên trưởng',
    initials: 'MS',
    years: 12,
    tone: 'primary',
    highlights: ['Cựu VĐV đội tuyển TP.HCM', 'Chứng chỉ HLV cấp quốc gia (VBF)', 'HCV đơn nam giải Hội khoẻ Phù Đổng'],
    specialties: ['Kỹ thuật đánh đơn', 'Thể lực', 'Thi đấu'],
    quote: 'Đánh hay bắt đầu từ bước chân đúng. Tôi dạy học viên di chuyển trước, đập cầu sau.',
  },
  {
    name: 'Trần Thu Yến',
    role: 'HLV lớp cơ bản & thiếu nhi',
    initials: 'TY',
    years: 8,
    tone: 'tertiary',
    highlights: ['Cử nhân GDTC – ĐH Sư phạm TDTT', 'Chuyên dạy trẻ 6–14 tuổi', 'Hơn 300 học viên nhập môn'],
    specialties: ['Nhập môn', 'Thiếu nhi', 'Cầm vợt & cổ tay'],
    quote: 'Người mới chỉ cần 8 buổi để rally được 20 quả. Quan trọng là tập đúng ngay từ đầu.',
  },
  {
    name: 'Lê Hoàng Phúc',
    role: 'HLV lớp nâng cao',
    initials: 'HP',
    years: 6,
    tone: 'secondary',
    highlights: ['Top 4 đôi nam mở rộng TP.HCM 2024', 'Chứng chỉ BWF Level 1 Coach', 'Phân tích video thi đấu'],
    specialties: ['Đánh đôi', 'Chiến thuật', 'Phòng thủ'],
    quote: 'Đánh đôi là chơi bằng đầu. Mình tập cho các bạn đọc trận và phối hợp ăn ý.',
  },
  {
    name: 'Phạm Bảo Ngọc',
    role: 'Trợ giảng & kèm riêng',
    initials: 'BN',
    years: 4,
    tone: 'primary',
    highlights: ['VĐV CLB cầu lông ĐH Bách Khoa', 'Chuyên kèm 1:1 cho người đi làm', 'Lịch linh hoạt buổi tối'],
    specialties: ['Kèm 1:1', 'Sửa lỗi kỹ thuật', 'Giao cầu'],
    quote: 'Mỗi người một lỗi riêng. Kèm riêng giúp sửa nhanh gấp đôi so với lớp đông.',
  },
]

export interface Program {
  name: string
  icon: string
  level: string
  price: string
  unit: string
  sessions: string
  features: string[]
  featured?: boolean
}

export const programs: Program[] = [
  {
    name: 'Lớp Cơ bản',
    icon: 'school',
    level: 'Người mới bắt đầu',
    price: '1.200.000đ',
    unit: '/tháng',
    sessions: '8 buổi • 90 phút',
    features: ['Cầm vợt, tư thế, bước chân', 'Phông cầu, lốp cầu, bỏ nhỏ', 'Tối đa 6 học viên/HLV', 'Mượn vợt miễn phí'],
  },
  {
    name: 'Lớp Nâng cao',
    icon: 'trending_up',
    level: 'Đã chơi trên 6 tháng',
    price: '1.600.000đ',
    unit: '/tháng',
    sessions: '8 buổi • 120 phút',
    features: ['Đập cầu, chặn cầu, đánh đôi', 'Chiến thuật & đọc trận', 'Đấu tập có HLV chấm', 'Quay video sửa lỗi'],
    featured: true,
  },
  {
    name: 'Kèm riêng 1:1',
    icon: 'person',
    level: 'Mọi trình độ',
    price: '350.000đ',
    unit: '/buổi',
    sessions: 'Tự chọn giờ • 60 phút',
    features: ['Giáo án riêng theo mục tiêu', 'Lịch học linh hoạt', 'Sửa lỗi chi tiết từng động tác', 'Có thể học 1:2 cùng bạn'],
  },
  {
    name: 'Lớp Thiếu nhi',
    icon: 'child_care',
    level: '6 – 14 tuổi',
    price: '1.000.000đ',
    unit: '/tháng',
    sessions: '8 buổi • 75 phút',
    features: ['Phát triển vận động & phản xạ', 'Học qua trò chơi', 'Báo cáo tiến độ cho phụ huynh', 'Giải đấu nội bộ mỗi quý'],
  },
]

export const scheduleSlots = [
  { day: 'Thứ 2 – 4 – 6', slots: [{ time: '17:30 – 19:00', name: 'Cơ bản' }, { time: '19:00 – 21:00', name: 'Nâng cao' }] },
  { day: 'Thứ 3 – 5', slots: [{ time: '17:00 – 18:15', name: 'Thiếu nhi' }, { time: '18:30 – 20:00', name: 'Cơ bản' }] },
  { day: 'Thứ 7', slots: [{ time: '07:00 – 08:15', name: 'Thiếu nhi' }, { time: '08:30 – 10:30', name: 'Nâng cao' }] },
  { day: 'Chủ nhật', slots: [{ time: '07:00 – 09:00', name: 'Đấu tập' }, { time: 'Cả ngày', name: 'Kèm riêng 1:1' }] },
]

export const testimonials = [
  {
    name: 'Chị Lan Anh',
    info: 'Học viên lớp Cơ bản',
    text: 'Đi làm cả ngày, tối đến lớp vừa tập vừa xả stress. Sau 2 tháng mình đã chơi được với nhóm ở công ty.',
  },
  {
    name: 'Anh Quốc Bảo',
    info: 'Học viên lớp Nâng cao',
    text: 'Thầy quay video từng pha rồi chỉ lỗi, nhờ vậy cú đập của mình mạnh và chuẩn hơn hẳn.',
  },
  {
    name: 'Phụ huynh bé Gia Huy',
    info: 'Lớp Thiếu nhi',
    text: 'Bé nhà mình mê đi tập, cuối tháng còn có báo cáo tiến độ nên bố mẹ rất yên tâm.',
  },
]
