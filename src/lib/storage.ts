/** Wrapper an toàn cho localStorage (có thể bị chặn trong private mode). */
export const storage = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* ignore */
    }
  },
  remove(key: string) {
    try {
      localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
  },
}

export const STORAGE_KEYS = {
  token: 'sy-access-token',
  theme: 'sy-theme',
} as const
