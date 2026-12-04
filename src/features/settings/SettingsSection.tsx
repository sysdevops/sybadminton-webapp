import { clsx } from 'clsx'
import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ErrorState, Skeleton } from '@/components/ui/States'
import { useSettings } from '@/hooks/useSettings'
import { CourtSettingsPanel } from './CourtSettingsPanel'
import { PolicyPanel } from './PolicyPanel'
import { RolesPanel } from './RolesPanel'

const tabs = [
  { key: 'courts', icon: 'stadium', label: 'Cấu hình sân & ca tập' },
  { key: 'roles', icon: 'manage_accounts', label: 'Phân quyền tài khoản' },
  { key: 'policy', icon: 'rule', label: 'Cấu hình quy định check-in & nghỉ phép' },
] as const

type TabKey = (typeof tabs)[number]['key']

export function SettingsSection() {
  const [active, setActive] = useState<TabKey>('courts')
  const settings = useSettings()

  const renderPanel = () => {
    if (active === 'roles') return <RolesPanel />
    if (settings.isPending) return <Skeleton className="h-40" />
    if (settings.isError) return <ErrorState message={settings.error.message} onRetry={() => settings.refetch()} />
    // dataUpdatedAt làm key để form reset khi dữ liệu server thay đổi
    return active === 'courts' ? (
      <CourtSettingsPanel key={settings.dataUpdatedAt} initial={settings.data.courts} />
    ) : (
      <PolicyPanel key={settings.dataUpdatedAt} initial={settings.data.policy} />
    )
  }

  return (
    <section className="space-y-5">
      <SectionHeader
        icon="tune"
        title="Khu Vực Cấu Hình Hệ Thống (Admin)"
        description="Thiết lập thông số vận hành, phân quyền tài khoản và quy định điểm danh"
      />
      <Card className="space-y-6 p-6">
        <div role="tablist" className="flex flex-wrap gap-2 border-b border-outline-variant/40 pb-4">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active === t.key}
              onClick={() => setActive(t.key)}
              className={clsx(
                'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-all duration-300 active:scale-95',
                active === t.key
                  ? 'bg-primary font-bold text-on-primary shadow-md shadow-primary/25'
                  : 'bg-surface-container font-semibold text-on-surface-variant hover:bg-surface-container-high',
              )}
            >
              <Icon name={t.icon} className="text-lg" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
        <div key={active} role="tabpanel" className="animate-page-in">
          {renderPanel()}
        </div>
      </Card>
    </section>
  )
}
