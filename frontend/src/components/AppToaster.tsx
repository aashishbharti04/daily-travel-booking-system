import { Toaster } from 'sonner'

import { useTheme } from '@/hooks/useTheme'

/** Toast portal that follows the active light/dark theme. */
export function AppToaster() {
  const { theme } = useTheme()
  return <Toaster richColors closeButton position="top-right" theme={theme} />
}
