import { http } from '../client'
import type { Court, CreateSessionPayload, ID, PersonRef, TeachingSession } from '@/types'

export interface SessionQuery {
  date: string
  courtId?: ID
}

export const scheduleService = {
  getCourts: () => http.get<Court[]>('/courts').then((r) => r.data),
  getCoaches: () => http.get<PersonRef[]>('/coaches').then((r) => r.data),
  getAssistants: () => http.get<PersonRef[]>('/assistants').then((r) => r.data),
  getSessions: (query: SessionQuery) =>
    http.get<TeachingSession[]>('/sessions', { params: query }).then((r) => r.data),
  createSession: (payload: CreateSessionPayload) =>
    http.post<TeachingSession>('/sessions', payload).then((r) => r.data),
}
