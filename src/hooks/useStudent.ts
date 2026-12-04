import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { studentService } from '@/api'
import { queryKeys } from '@/api/queryKeys'

export const useAttendanceCalendar = (month: string) =>
  useQuery({ queryKey: queryKeys.me.calendar(month), queryFn: () => studentService.getCalendar(month) })

export const useStudentStats = (month: string) =>
  useQuery({ queryKey: queryKeys.me.stats(month), queryFn: () => studentService.getStats(month) })

export const useTodayCheckIn = () => useQuery({ queryKey: queryKeys.me.today, queryFn: studentService.getTodayCheckIn })

export const useStudentCheckIn = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentService.checkIn,
    onSuccess: (data) => {
      qc.setQueryData(queryKeys.me.today, data)
      qc.invalidateQueries({ queryKey: queryKeys.me.all })
    },
  })
}
