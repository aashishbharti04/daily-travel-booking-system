import { ArrowRight, CalendarClock, MapPin, Plus, Route, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { Skeleton } from '@/components/ui/Skeleton'
import { buttonVariants } from '@/components/ui/button-variants'
import { useBookings } from '@/hooks/useBookings'
import { useSeo } from '@/hooks/useSeo'
import { getApiErrorMessage } from '@/lib/api'
import { cn, formatDateTime } from '@/lib/utils'

const DRIVER_LABELS: Record<string, string> = {
  any: 'Any driver',
  male: 'Male driver',
  female: 'Female driver',
}

function BookingSkeleton() {
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
      </CardContent>
    </Card>
  )
}

export function TravelLogPage() {
  useSeo({ title: 'Travel Log', description: 'Review your past ride bookings and journeys.' })
  const { data, isLoading, isError, error, refetch } = useBookings()

  return (
    <div className="container max-w-3xl py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Travel log</h1>
          <p className="mt-2 text-muted-foreground">A record of every ride you have booked.</p>
        </div>
        <Link to="/book" className={buttonVariants()}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Book a ride
        </Link>
      </div>

      {isLoading && (
        <div className="grid gap-4" aria-busy="true" aria-label="Loading bookings">
          {Array.from({ length: 3 }).map((_, index) => (
            <BookingSkeleton key={index} />
          ))}
        </div>
      )}

      {isError && (
        <ErrorState message={getApiErrorMessage(error)} onRetry={() => void refetch()} />
      )}

      {!isLoading && !isError && data?.length === 0 && (
        <EmptyState
          icon={<Route className="h-7 w-7" />}
          title="No trips yet"
          description="When you book a ride, it will show up here so you can revisit your journeys."
          action={
            <Link to="/book" className={buttonVariants()}>
              Book your first ride
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
      )}

      {!isLoading && !isError && data && data.length > 0 && (
        <ul className="grid gap-4">
          {data.map((booking) => (
            <li key={booking.id}>
              <Card className="animate-fade-in transition-shadow hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-2 text-base font-semibold">
                      <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{booking.origin}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span>{booking.destination}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {booking.urgent && (
                        <Badge variant="warning">
                          <Zap className="h-3 w-3" aria-hidden="true" />
                          Urgent
                        </Badge>
                      )}
                      <Badge variant="muted">
                        {DRIVER_LABELS[booking.driver_preference] ?? booking.driver_preference}
                      </Badge>
                    </div>
                  </div>
                  <div className={cn('mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground')}>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="h-4 w-4" aria-hidden="true" />
                      Departs: {booking.depart_time}
                    </span>
                    <span>Booked: {formatDateTime(booking.created_at)}</span>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
