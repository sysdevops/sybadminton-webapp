import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Field'
import { useUpdatePolicySettings } from '@/hooks/useSettings'
import { checkInRuleOptions, leaveNoticeOptions } from '@/lib/labels'
import { useToast } from '@/providers/ToastProvider'
import type { CheckInRule, LeaveNoticeHours, PolicySettings } from '@/types'
import { PanelCard } from './PanelCard'

export function PolicyPanel({ initial }: { initial: PolicySettings }) {
  const [form, setForm] = useState(initial)
  const update = useUpdatePolicySettings()
  const { notify } = useToast()
  const dirty = form.checkInRule !== initial.checkInRule || form.leaveNoticeHours !== initial.leaveNoticeHours

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <PanelCard title="Quy định Check-in trước giờ tập" description="Học viên cần check-in trước giờ bắt đầu ca tập tối thiểu:">
          <Select
            value={form.checkInRule}
            onChange={(e) => setForm((f) => ({ ...f, checkInRule: e.target.value as CheckInRule }))}
          >
            {checkInRuleOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </PanelCard>
        <PanelCard title="Quy định Xin nghỉ phép & Bảo lưu" description="Thời gian báo nghỉ hợp lệ để được xếp lịch học bù:">
          <Select
            value={form.leaveNoticeHours}
            onChange={(e) => setForm((f) => ({ ...f, leaveNoticeHours: Number(e.target.value) as LeaveNoticeHours }))}
          >
            {leaveNoticeOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </PanelCard>
      </div>
      <div className="flex justify-end">
        <Button
          className="text-xs font-bold"
          disabled={!dirty}
          loading={update.isPending}
          onClick={() =>
            update.mutate(form, {
              onSuccess: () => notify('Đã lưu quy định'),
              onError: (e) => notify(e.message, 'error'),
            })
          }
        >
          Lưu quy định
        </Button>
      </div>
    </div>
  )
}
