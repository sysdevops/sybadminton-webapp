import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { settingsService } from '@/api'
import { queryKeys } from '@/api/queryKeys'
import type { SystemSettings } from '@/types'

export const useSettings = () => useQuery({ queryKey: queryKeys.settings.all, queryFn: settingsService.get })
export const useRoles = () => useQuery({ queryKey: queryKeys.settings.roles, queryFn: settingsService.getRoles })

export const useUpdateCourtSettings = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: settingsService.updateCourts,
    onSuccess: (courts) =>
      qc.setQueryData<SystemSettings>(queryKeys.settings.all, (old) => (old ? { ...old, courts } : old)),
  })
}

export const useUpdatePolicySettings = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: settingsService.updatePolicy,
    onSuccess: (policy) =>
      qc.setQueryData<SystemSettings>(queryKeys.settings.all, (old) => (old ? { ...old, policy } : old)),
  })
}
