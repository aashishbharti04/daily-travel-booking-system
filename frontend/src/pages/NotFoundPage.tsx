import { Link } from 'react-router-dom'

import { buttonVariants } from '@/components/ui/button-variants'
import { useSeo } from '@/hooks/useSeo'
import { cn } from '@/lib/utils'

export function NotFoundPage() {
  useSeo({ title: 'Page not found', description: 'The page you are looking for does not exist.' })

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-7xl font-extrabold text-primary/30">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Sorry, we couldn&apos;t find the page you were looking for.
      </p>
      <Link to="/" className={cn(buttonVariants({ size: 'lg' }), 'mt-8')}>
        Back to home
      </Link>
    </div>
  )
}
