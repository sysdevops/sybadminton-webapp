import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'

export default function PlaceholderPage({ title, icon = 'construction' }: { title: string; icon?: string }) {
  return (
    <Card className="flex flex-col items-center gap-3 p-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary-fixed text-on-tertiary-fixed-variant">
        <Icon name={icon} className="text-2xl" />
      </div>
      <h1 className="font-headline text-2xl font-bold text-on-surface">{title}</h1>
      <p className="text-sm text-on-surface-variant">Trang này đang được phát triển.</p>
    </Card>
  )
}
