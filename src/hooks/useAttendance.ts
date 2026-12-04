import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { attendanceService } from '@/api'
import { queryKeys } from '@/api/queryKeys'
import type { AttendanceQuery } from '@/types'

export const useAttendances = (query: AttendanceQuery) =>
  useQuery({
    queryKey: queryKeys.attendances.list(query),
    queryFn: () => attendanceService.list(query),
    placeholderData: keepPreviousData,
  })

export const useCheckIn = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: attendanceService.checkIn,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.attendances.all })
      qc.invalidateQueries({ queryKey: queryKeys.dashboard.all })
    },
  })
}
