import { api } from '@/lib/api'
import type { BillingResponse } from '@/types'

export async function estimateFare(distanceKm: number): Promise<BillingResponse> {
  const { data } = await api.post<BillingResponse>('/billing/estimate', {
    distance_km: distanceKm,
  })
  return data
}
