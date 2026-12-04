import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { scheduleService } from '@/api'
import { queryKeys } from '@/api/queryKeys'
import type { SessionQuery } from '@/api/services/schedule.service'

export const useCourts = () => useQuery({ queryKey: queryKeys.courts, queryFn: scheduleService.getCourts, staleTime: 5 * 60_000 })
export const useCoaches = () => useQuery({ queryKey: queryKeys.coaches, queryFn: scheduleService.getCoaches, staleTime: 5 * 60_000 })
export const useAssistants = () =>
  useQuery({ queryKey: queryKeys.assistants, queryFn: scheduleService.getAssistants, staleTime: 5 * 60_000 })

export const useSessions = (query: SessionQuery) =>
  useQuery({ queryKey: queryKeys.sessions.list(query), queryFn: () => scheduleService.getSessions(query) })

export const useCreateSession = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: scheduleService.createSession,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.sessions.all })
      qc.invalidateQueries({ queryKey: queryKeys.dashboard.all })
    },
  })
}
