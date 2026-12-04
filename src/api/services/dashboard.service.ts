import { http } from '../client'
import type { DashboardSummary } from '@/types'

export const dashboardService = {
  getSummary: (date: string) =>
    http.get<DashboardSummary>('/dashboard/summary', { params: { date } }).then((r) => r.data),
}
