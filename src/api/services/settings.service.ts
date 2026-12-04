import { http } from '../client'
import type { CourtSettings, PolicySettings, Role, SystemSettings } from '@/types'

export const settingsService = {
  get: () => http.get<SystemSettings>('/settings').then((r) => r.data),
  updateCourts: (payload: Partial<CourtSettings>) =>
    http.put<CourtSettings>('/settings/courts', payload).then((r) => r.data),
  updatePolicy: (payload: Partial<PolicySettings>) =>
    http.put<PolicySettings>('/settings/policy', payload).then((r) => r.data),
  getRoles: () => http.get<Role[]>('/roles').then((r) => r.data),
}
