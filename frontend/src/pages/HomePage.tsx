import {
  ArrowRight,
  Calculator,
  History,
  MapPin,
  Moon,
  ShieldCheck,
  Smartphone,
  UserCog,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { Card, CardContent } from '@/components/ui/Card'
import { buttonVariants } from '@/components/ui/button-variants'
import { useAuth } from '@/hooks/useAuth'
import { useSeo } from '@/hooks/useSeo'
import { siteConfig } from '@/lib/site'

const features = [
  {
    icon: ShieldCheck,
    title: 'Secure accounts',
    description: 'Hashed passwords and JWT-based authentication keep your account safe.',
  },
  {
    icon: UserCog,
    title: 'Driver preferences',
    description: 'Choose your preferred driver and flag urgent trips when time matters.',
  },
  {
    icon: Calculator,
    title: 'Instant fare estimates',
    description: 'Know the cost before you ride with transparent distance-based pricing.',
  },
  {
    icon: History,
    title: 'Travel log',
    description: 'Every booking is saved so you can revisit your journeys any time.',
  },
  {
    icon: Moon,
    title: 'Dark & light mode',
    description: 'A comfortable experience day or night, synced to your system theme.',
  },
  {
    icon: Smartphone,
    title: 'Works everywhere',
    description: 'Responsive and accessible across mobile, tablet and desktop.',
  },
]

const steps = [
  { number: '01', title: 'Create an account', description: 'Sign up with your phone number in seconds.' },
  { number: '02', title: 'Book a ride', description: 'Set your route, time and driver preference.' },
  { number: '03', title: 'Track & estimate', description: 'Review your travel log and estimate fares any time.' },
]

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: siteConfig.name,
  description: siteConfig.description,
  applicationCategory: 'TravelApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
}

export function HomePage() {
  useSeo({
    title: siteConfig.name,
    description: siteConfig.description,
  })
  const { isAuthenticated } = useAuth()
  const primaryCta = isAuthenticated ? { to: '/dashboard', label: 'Go to dashboard' } : { to: '/register', label: 'Get started free' }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background"
          aria-hidden="true"
        />
        <div className="container flex flex-col items-center py-20 text-center md:py-28">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground animate-fade-in">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            Your daily ride, simplified
          </span>
          <h1 className="max-w-3xl animate-fade-in-up text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Book daily rides in{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              seconds
            </span>
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-in-up text-lg text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex animate-fade-in-up flex-col gap-3 sm:flex-row">
            <Link to={primaryCta.to} className={buttonVariants({ size: 'lg' })}>
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/billing" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Estimate a fare
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-16" aria-labelledby="features-heading">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="features-heading" className="text-3xl font-bold tracking-tight">
            Everything you need to ride
          </h2>
          <p className="mt-3 text-muted-foreground">
            Thoughtfully designed features that make daily travel effortless.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-card/40 py-16" aria-labelledby="steps-heading">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="steps-heading" className="text-3xl font-bold tracking-tight">
              How it works
            </h2>
            <p className="mt-3 text-muted-foreground">Three simple steps from sign-up to your first ride.</p>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="relative">
                <span className="text-5xl font-extrabold text-primary/20">{step.number}</span>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-accent p-10 text-center text-primary-foreground md:p-16">
          <h2 className="text-3xl font-bold tracking-tight">Ready to ride?</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
            Create your free account and book your first trip today.
          </p>
          <Link
            to={primaryCta.to}
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-background px-6 text-base font-medium text-foreground transition-transform hover:scale-[1.02]"
          >
            {primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
