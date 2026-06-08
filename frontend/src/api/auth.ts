import { api } from '@/lib/api'
import type { Account, AuthResponse } from '@/types'

export async function register(input: {
  phone_number: string
  name: string
  password: string
}): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', input)
  return data
}

export async function login(input: {
  phone_number: string
  password: string
}): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', input)
  return data
}

export async function getMe(): Promise<Account> {
  const { data } = await api.get<Account>('/auth/me')
  return data
}

export async function deleteAccount(): Promise<void> {
  await api.delete('/auth/me')
}
