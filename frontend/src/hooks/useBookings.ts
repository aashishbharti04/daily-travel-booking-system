import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { createBooking, listBookings } from '@/api/bookings'
import type { BookingInput } from '@/types'

export function useBookings() {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: listBookings,
  })
}

export function useCreateBooking() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: BookingInput) => createBooking(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}
