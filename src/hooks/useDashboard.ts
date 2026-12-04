import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '@/api'
import { queryKeys } from '@/api/queryKeys'

export const useDashboardSummary = (date: string) =>
  useQuery({ queryKey: queryKeys.dashboard.summary(date), queryFn: () => dashboardService.getSummary(date) })
