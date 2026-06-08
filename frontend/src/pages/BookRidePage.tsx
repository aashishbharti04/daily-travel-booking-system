import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin, Navigation } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { useBookings, useCreateBooking } from '@/hooks/useBookings'
import { useSeo } from '@/hooks/useSeo'
import { getApiErrorMessage } from '@/lib/api'

const schema = z.object({
  origin: z.string().trim().min(2, 'Enter a pickup location'),
  destination: z.string().trim().min(2, 'Enter a destination'),
  depart_time: z.string().trim().min(1, 'Enter a departure time'),
  driver_preference: z.enum(['any', 'male', 'female']),
  urgent: z.boolean(),
})

type FormValues = z.infer<typeof schema>

export function BookRidePage() {
  useSeo({ title: 'Book a Ride', description: 'Book your next ride with driver preferences.' })
  const navigate = useNavigate()
  const createBooking = useCreateBooking()
  // Prefetch the travel log so it is instant after booking.
  useBookings()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { driver_preference: 'any', urgent: false },
  })

  const onSubmit = async (values: FormValues) => {
    try {
      await createBooking.mutateAsync(values)
      toast.success('Ride booked! We are at your service.')
      navigate('/travel-log')
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    }
  }

  return (
    <div className="container max-w-2xl py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Book a ride</h1>
        <p className="mt-2 text-muted-foreground">
          Tell us where you are headed and we will take care of the rest.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trip details</CardTitle>
          <CardDescription>All fields are required unless noted.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Pickup location" htmlFor="origin" error={errors.origin?.message}>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="origin"
                    className="pl-9"
                    placeholder="Connaught Place"
                    hasError={!!errors.origin}
                    {...register('origin')}
                  />
                </div>
              </Field>
              <Field label="Destination" htmlFor="destination" error={errors.destination?.message}>
                <div className="relative">
                  <Navigation
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="destination"
                    className="pl-9"
                    placeholder="IGI Airport"
                    hasError={!!errors.destination}
                    {...register('destination')}
                  />
                </div>
              </Field>
            </div>

            <Field
              label="Departure time"
              htmlFor="depart_time"
              hint="For example: 09:30 AM"
              error={errors.depart_time?.message}
            >
              <Input
                id="depart_time"
                placeholder="09:30 AM"
                hasError={!!errors.depart_time}
                {...register('depart_time')}
              />
            </Field>

            <Field label="Driver preference" htmlFor="driver_preference">
              <Select id="driver_preference" {...register('driver_preference')}>
                <option value="any">No preference</option>
                <option value="male">Male driver</option>
                <option value="female">Female driver</option>
              </Select>
            </Field>

            <label className="flex cursor-pointer items-center gap-3 rounded-md border border-border p-3 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-input accent-primary"
                {...register('urgent')}
              />
              <span>
                <span className="font-medium">Mark as urgent</span>
                <span className="block text-muted-foreground">
                  Prioritise this trip if you are in a hurry.
                </span>
              </span>
            </label>

            <Button type="submit" className="w-full" isLoading={createBooking.isPending}>
              Confirm booking
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
