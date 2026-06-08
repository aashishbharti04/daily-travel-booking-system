import axios, { AxiosError } from 'axios'

import { tokenStorage } from './storage'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach the bearer token (if any) to every outgoing request.
api.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

interface ApiErrorBody {
  detail?: string | Array<{ msg?: string }>
}

/** Convert any thrown value into a human-friendly message for the UI. */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (error instanceof AxiosError) {
    if (error.code === 'ERR_NETWORK') {
      return 'Cannot reach the server. Is the backend running?'
    }
    const body = error.response?.data as ApiErrorBody | undefined
    const detail = body?.detail
    if (typeof detail === 'string') return detail
    if (Array.isArray(detail) && detail[0]?.msg) return detail[0].msg
  }
  if (error instanceof Error && error.message) return error.message
  return fallback
}
