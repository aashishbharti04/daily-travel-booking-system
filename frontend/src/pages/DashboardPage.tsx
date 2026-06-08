import { Calculator, History, MapPin, Plus, Trash2 } from 'lucide-react'
import { type ComponentType, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { buttonVariants } from '@/components/ui/button-variants'
import { useAuth } from '@/hooks/useAuth'
import { useBookings } from '@/hooks/useBookings'
import { useSeo } from '@/hooks/useSeo'
import { getApiErrorMessage } from '@/lib/api'

interface QuickAction {
  to: string
  label: string
  description: string
  icon: ComponentType<{ className?: string }>
}

const quickActions: QuickAction[] = [
  { to: '/book', label: 'Book a ride', description: 'Plan a new trip', icon: Plus },
  { to: '/travel-log', label: 'Travel log', description: 'See past journeys', icon: History },
  { to: '/billing', label: 'Fare estimator', description: 'Estimate a fare', icon: Calculator },
]

export function DashboardPage() {
  useSeo({ title: 'Dashboard', description: 'Your Daily Travel Booking System dashboard.' })
  const { account, deleteAccount } = useAuth()
  const { data: bookings, isLoading } = useBookings()
  const navigate = useNavigate()
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await deleteAccount()
      toast.success('Your account has been deleted.')
      navigate('/')
    } catch (error) {
      toast.error(getApiErrorMessage(error))
      setIsDeleting(false)
    }
  }

  return (
    <div className="container max-w-4xl py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back{account?.name ? `, ${account.name}` : ''} 👋
        </h1>
        <p className="mt-2 text-muted-foreground">Here is a quick look at your travel activity.</p>
      </header>

      {/* Stats */}
      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Total trips booked</p>
            {isLoading ? (
              <Skeleton className="mt-2 h-8 w-16" />
            ) : (
              <p className="mt-1 text-3xl font-bold">{bookings?.length ?? 0}</p>
            )}
          </CardContent>
        </Card>
        <Card className="sm:col-span-2">
          <CardContent className="flex h-full items-center gap-3 p-6">
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            <p className="text-sm text-muted-foreground">
              {isLoading
                ? 'Loading your latest trip…'
                : bookings && bookings.length > 0
                  ? `Most recent: ${bookings[0].origin} → ${bookings[0].destination}`
                  : 'No trips yet — book your first ride to get started.'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <h2 className="mb-4 text-lg font-semibold">Quick actions</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {quickActions.map(({ to, label, description, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-lg border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-semibold group-hover:text-primary">{label}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>

      {/* Danger zone */}
      <Card className="mt-12 border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Danger zone</CardTitle>
          <CardDescription>
            Deleting your account permanently removes your profile and all bookings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {confirmingDelete ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button variant="destructive" isLoading={isDeleting} onClick={handleDelete}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Yes, delete my account
              </Button>
              <Button
                variant="outline"
                onClick={() => setConfirmingDelete(false)}
                disabled={isDeleting}
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button variant="outline" onClick={() => setConfirmingDelete(true)}>
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete account
            </Button>
          )}
        </CardContent>
      </Card>

      <p className="mt-6 text-center text-sm text-muted-foreground sm:hidden">
        <Link to="/book" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          Book a ride
        </Link>
      </p>
    </div>
  )
}
