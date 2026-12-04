import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { TextInput } from '@/components/ui/Field'
import { useCourts } from '@/hooks/useSchedule'
import { useUpdateCourtSettings } from '@/hooks/useSettings'
import { useToast } from '@/providers/ToastProvider'
import type { CourtSettings } from '@/types'
import { PanelCard, Tag } from './PanelCard'

export function CourtSettingsPanel({ initial }: { initial: CourtSettings }) {
  const [form, setForm] = useState(initial)
  const courts = useCourts()
  const update = useUpdateCourtSettings()
  const { notify } = useToast()
  const activeCount = courts.data?.filter((c) => c.status === 'active').length

  const save = () =>
    update.mutate(form, {
      onSuccess: () => notify('Đã lưu cấu hình sân'),
      onError: (e) => notify(e.message, 'error'),
    })

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      <PanelCard
        title="Số lượng sân hoạt động"
        tag={<Tag tone="primary">{activeCount ?? '–'} Sân</Tag>}
        description={`Quản lý danh sách ${courts.data?.map((c) => c.name).join(', ') ?? 'sân'} và trạng thái bảo trì mặt thảm.`}
      >
        <label className="flex items-center justify-between pt-2">
          <span className="text-xs font-semibold text-on-surface">Mở đặt lịch tự động</span>
          <input
            type="checkbox"
            checked={form.autoBooking}
            onChange={(e) => setForm((f) => ({ ...f, autoBooking: e.target.checked }))}
            className="rounded text-primary focus:ring-primary"
          />
        </label>
      </PanelCard>

      <PanelCard
        title="Khung giờ ca tập"
        tag={<Tag tone="tertiary">{form.sessionDurationMinutes} phút/ca</Tag>}
        description="Thời lượng tiêu chuẩn cho lớp Thường và lớp Kèm riêng 1:1."
      >
        <div className="grid grid-cols-2 gap-2 pt-2">
          <label className="col-span-2 sm:col-span-1">
            <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Giờ mở – đóng cửa</span>
            <TextInput
              value={form.openingHours}
              onChange={(e) => setForm((f) => ({ ...f, openingHours: e.target.value }))}
              className="py-1.5"
            />
          </label>
          <label className="col-span-2 sm:col-span-1">
            <span className="mb-1 block text-xs font-semibold text-on-surface-variant">Phút / ca</span>
            <TextInput
              type="number"
              min={30}
              step={15}
              value={form.sessionDurationMinutes}
              onChange={(e) => setForm((f) => ({ ...f, sessionDurationMinutes: Number(e.target.value) }))}
              className="py-1.5"
            />
          </label>
        </div>
      </PanelCard>

      <PanelCard
        title="Sĩ số tối đa"
        tag={<Tag tone="secondary">{form.maxStudentsPerCourt} HV/Sân</Tag>}
        description="Giới hạn học viên cho mỗi sân lớp Thường để đảm bảo chất lượng."
      >
        <div className="flex items-end justify-between gap-3 pt-2">
          <TextInput
            type="number"
            aria-label="Sĩ số tối đa"
            min={1}
            max={12}
            value={form.maxStudentsPerCourt}
            onChange={(e) => setForm((f) => ({ ...f, maxStudentsPerCourt: Number(e.target.value) }))}
            className="w-20! py-1.5"
          />
          <Button size="sm" className="shrink-0 text-xs font-bold" loading={update.isPending} onClick={save}>
            Lưu cấu hình sân
          </Button>
        </div>
      </PanelCard>
    </div>
  )
}
