import { zodResolver } from '@hookform/resolvers/zod'
import { Calculator } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { useSeo } from '@/hooks/useSeo'
import { estimateFare } from '@/api/billing'
import { getApiErrorMessage } from '@/lib/api'
import { formatCurrency } from '@/lib/utils'
import type { BillingResponse } from '@/types'

const schema = z.object({
  distance_km: z.coerce
    .number({ message: 'Enter a valid distance' })
    .positive('Distance must be greater than 0')
    .max(100000, 'That distance seems too large'),
})

type FormValues = z.infer<typeof schema>

export function BillingPage() {
  useSeo({
    title: 'Fare Estimator',
    description: 'Estimate your ride fare instantly based on distance travelled.',
  })
  const [result, setResult] = useState<BillingResponse | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    try {
      const response = await estimateFare(values.distance_km)
      setResult(response)
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    }
  }

  return (
    <div className="container max-w-xl py-16">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Calculator className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Fare Estimator</h1>
        <p className="mt-2 text-muted-foreground">
          Enter the trip distance to get an instant fare estimate.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Estimate your fare</CardTitle>
          <CardDescription>Pricing is calculated per kilometre travelled.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Field
              label="Distance (km)"
              htmlFor="distance_km"
              error={errors.distance_km?.message}
            >
              <Input
                id="distance_km"
                type="number"
                step="0.1"
                min="0"
                inputMode="decimal"
                placeholder="12.5"
                hasError={!!errors.distance_km}
                {...register('distance_km')}
              />
            </Field>
            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Calculate fare
            </Button>
          </form>

          {result && (
            <div
              className="mt-6 animate-scale-in rounded-lg border border-border bg-secondary/50 p-6 text-center"
              aria-live="polite"
            >
              <p className="text-sm text-muted-foreground">Estimated fare</p>
              <p className="mt-1 text-4xl font-extrabold text-primary">
                {formatCurrency(result.fare, result.currency_symbol)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.distance_km} km ×{' '}
                {formatCurrency(result.rate_per_km, result.currency_symbol)}/km
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
