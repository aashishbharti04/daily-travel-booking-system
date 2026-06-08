import { createContext } from 'react'

import type { Account } from '@/types'

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

export interface RegisterInput {
  phone_number: string
  name: string
  password: string
}

export interface AuthContextValue {
  account: Account | null
  status: AuthStatus
  isAuthenticated: boolean
  login: (phoneNumber: string, password: string) => Promise<void>
  register: (input: RegisterInput) => Promise<void>
  logout: () => void
  deleteAccount: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
