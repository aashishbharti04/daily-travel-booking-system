import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'

import * as authApi from '@/api/auth'
import { tokenStorage } from '@/lib/storage'
import type { Account } from '@/types'

import { AuthContext, type AuthStatus, type RegisterInput } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')

  // On first load, validate any stored token by fetching the profile.
  useEffect(() => {
    const token = tokenStorage.get()
    if (!token) {
      setStatus('unauthenticated')
      return
    }
    authApi
      .getMe()
      .then((acc) => {
        setAccount(acc)
        setStatus('authenticated')
      })
      .catch(() => {
        tokenStorage.clear()
        setAccount(null)
        setStatus('unauthenticated')
      })
  }, [])

  const login = useCallback(async (phoneNumber: string, password: string) => {
    const res = await authApi.login({ phone_number: phoneNumber, password })
    tokenStorage.set(res.access_token)
    setAccount(res.account)
    setStatus('authenticated')
  }, [])

  const register = useCallback(async (input: RegisterInput) => {
    const res = await authApi.register(input)
    tokenStorage.set(res.access_token)
    setAccount(res.account)
    setStatus('authenticated')
  }, [])

  const logout = useCallback(() => {
    tokenStorage.clear()
    setAccount(null)
    setStatus('unauthenticated')
  }, [])

  const deleteAccount = useCallback(async () => {
    await authApi.deleteAccount()
    tokenStorage.clear()
    setAccount(null)
    setStatus('unauthenticated')
  }, [])

  const value = useMemo(
    () => ({
      account,
      status,
      isAuthenticated: status === 'authenticated',
      login,
      register,
      logout,
      deleteAccount,
    }),
    [account, status, login, register, logout, deleteAccount],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
