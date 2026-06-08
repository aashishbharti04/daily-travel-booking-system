// Centralised, defensive access to the persisted auth token.
// Wrapped in try/catch so the app still works when storage is unavailable
// (e.g. private browsing modes).

const TOKEN_KEY = 'dtbs_token'

export const tokenStorage = {
  get(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },
  set(token: string): void {
    try {
      localStorage.setItem(TOKEN_KEY, token)
    } catch {
      /* ignore */
    }
  },
  clear(): void {
    try {
      localStorage.removeItem(TOKEN_KEY)
    } catch {
      /* ignore */
    }
  },
}
