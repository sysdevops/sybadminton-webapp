import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { paths } from '@/routes/paths'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center">
      <p className="font-headline text-6xl font-bold text-primary">404</p>
      <p className="text-on-surface-variant">Không tìm thấy trang bạn yêu cầu.</p>
      <Link to={paths.home}>
        <Button variant="tonal" icon="home">
          Về trang chủ
        </Button>
      </Link>
    </div>
  )
}
