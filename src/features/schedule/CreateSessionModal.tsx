import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Field, Select, TextInput } from '@/components/ui/Field'
import { Modal } from '@/components/ui/Modal'
import { useAssistants, useCoaches, useCourts, useCreateSession } from '@/hooks/useSchedule'
import { classTypeMeta } from '@/lib/labels'
import { useToast } from '@/providers/ToastProvider'
import type { ClassType, CreateSessionPayload } from '@/types'

interface Props {
  open: boolean
  date: string
  onClose: () => void
}

const initialForm = (date: string): CreateSessionPayload => ({
  date,
  courtId: '',
  startTime: '17:30',
  endTime: '19:00',
  title: '',
  classType: 'group',
  headCoachId: '',
  assistantId: '',
  assistantTask: '',
  capacity: 6,
})

export function CreateSessionModal({ open, date, onClose }: Props) {
  const courts = useCourts()
  const coaches = useCoaches()
  const assistants = useAssistants()
  const createSession = useCreateSession()
  const { notify } = useToast()
  const [form, setForm] = useState(() => initialForm(date))

  const set = <K extends keyof CreateSessionPayload>(key: K, value: CreateSessionPayload[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const close = () => {
    setForm(initialForm(date))
    createSession.reset()
    onClose()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const payload: CreateSessionPayload = {
      ...form,
      assistantId: form.assistantId || undefined,
      assistantTask: form.assistantTask || undefined,
    }
    createSession.mutate(payload, {
      onSuccess: () => {
        notify('Đã điều phối ca mới')
        close()
      },
    })
  }

  return (
    <Modal
      open={open}
      title="Điều phối ca mới"
      onClose={close}
      footer={
        <>
          <Button variant="tonal" onClick={close}>
            Huỷ
          </Button>
          <Button type="submit" form="create-session-form" loading={createSession.isPending}>
            Tạo ca
          </Button>
        </>
      }
    >
      <form id="create-session-form" onSubmit={submit} className="grid grid-cols-2 gap-4">
        <Field label="Tiêu đề buổi tập" className="col-span-2">
          <TextInput required value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="VD: Kỹ thuật phông cầu" />
        </Field>
        <Field label="Sân">
          <Select required value={form.courtId} onChange={(e) => set('courtId', e.target.value)}>
            <option value="">— Chọn sân —</option>
            {courts.data?.map((c) => (
              <option key={c.id} value={c.id} disabled={c.status !== 'active'}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Hình thức">
          <Select
            value={form.classType}
            onChange={(e) => {
              const v = e.target.value as ClassType
              setForm((f) => ({ ...f, classType: v, capacity: v === 'group' ? 6 : 1 }))
            }}
          >
            {(Object.keys(classTypeMeta) as ClassType[]).map((k) => (
              <option key={k} value={k}>
                {classTypeMeta[k].label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Bắt đầu">
          <TextInput type="time" required value={form.startTime} onChange={(e) => set('startTime', e.target.value)} />
        </Field>
        <Field label="Kết thúc">
          <TextInput type="time" required value={form.endTime} onChange={(e) => set('endTime', e.target.value)} />
        </Field>
        <Field label="HLV chính">
          <Select required value={form.headCoachId} onChange={(e) => set('headCoachId', e.target.value)}>
            <option value="">— Chọn HLV —</option>
            {coaches.data?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Sĩ số tối đa">
          <TextInput
            type="number"
            min={1}
            max={12}
            required
            disabled={form.classType !== 'group'}
            value={form.capacity}
            onChange={(e) => set('capacity', Number(e.target.value))}
          />
        </Field>
        <Field label="Trợ giảng hỗ trợ" className="col-span-2">
          <Select value={form.assistantId} onChange={(e) => set('assistantId', e.target.value)}>
            <option value="">— Không phân công —</option>
            {assistants.data?.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </Select>
        </Field>
        {form.assistantId && (
          <Field label="Nhiệm vụ trợ giảng" className="col-span-2">
            <TextInput value={form.assistantTask} onChange={(e) => set('assistantTask', e.target.value)} placeholder="VD: Nhặt cầu, hỗ trợ khởi động" />
          </Field>
        )}
        {createSession.isError && (
          <p className="col-span-2 rounded-lg bg-error-container px-3 py-2 text-sm text-on-error-container">
            {createSession.error.message}
          </p>
        )}
      </form>
    </Modal>
  )
}
