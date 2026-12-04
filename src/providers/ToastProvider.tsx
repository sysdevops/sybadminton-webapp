import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import { Icon } from '@/components/ui/Icon'

type ToastKind = 'success' | 'error' | 'info'
interface Toast {
  id: number
  kind: ToastKind
  message: string
}
interface ToastCtx {
  notify: (message: string, kind?: ToastKind) => void
}

const ToastContext = createContext<ToastCtx | null>(null)
let seq = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const notify = useCallback((message: string, kind: ToastKind = 'success') => {
    const id = ++seq
    setToasts((t) => [...t, { id, kind, message }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }, [])

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={clsx(
              'animate-toast-in flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-soft',
              t.kind === 'success' && 'bg-primary text-on-primary',
              t.kind === 'error' && 'bg-error text-on-error',
              t.kind === 'info' && 'bg-inverse-surface text-inverse-on-surface',
            )}
          >
            <Icon name={t.kind === 'success' ? 'check_circle' : t.kind === 'error' ? 'error' : 'info'} className="text-lg" />
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast phải được dùng bên trong ToastProvider')
  return ctx
}
