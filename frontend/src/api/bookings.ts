import { api } from '@/lib/api'
import type { Booking, BookingInput } from '@/types'

export async function listBookings(): Promise<Booking[]> {
  const { data } = await api.get<Booking[]>('/bookings')
  return data
}

export async function createBooking(input: BookingInput): Promise<Booking> {
  const { data } = await api.post<Booking>('/bookings', input)
  return data
}
