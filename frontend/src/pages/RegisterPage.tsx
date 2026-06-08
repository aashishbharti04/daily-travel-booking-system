import { zodResolver } from '@hookform/resolvers/zod'
import { UserPlus } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'

import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'
import { useSeo } from '@/hooks/useSeo'
import { getApiErrorMessage } from '@/lib/api'

const schema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  phone_number: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\+?[0-9]{7,15}$/, 'Enter a valid phone number (7–15 digits)'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
})

type FormValues = z.infer<typeof schema>

export function RegisterPage() {
  useSeo({
    title: 'Create account',
    description: 'Create a free Daily Travel Booking System account to start booking rides.',
  })
  const { register: registerAccount, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  const onSubmit = async (values: FormValues) => {
    try {
      await registerAccount(values)
      toast.success('Account created — welcome aboard!')
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    }
  }

  return (
    <div className="container flex items-center justify-center py-16">
      <Card className="w-full max-w-md animate-scale-in">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserPlus className="h-6 w-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>It only takes a few seconds to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Field label="Full name" htmlFor="name" error={errors.name?.message}>
              <Input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Ada Lovelace"
                hasError={!!errors.name}
                {...register('name')}
              />
            </Field>
            <Field label="Phone number" htmlFor="phone_number" error={errors.phone_number?.message}>
              <Input
                id="phone_number"
                type="tel"
                autoComplete="tel"
                placeholder="9876543210"
                hasError={!!errors.phone_number}
                {...register('phone_number')}
              />
            </Field>
            <Field
              label="Password"
              htmlFor="password"
              hint="At least 8 characters."
              error={errors.password?.message}
            >
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                hasError={!!errors.password}
                {...register('password')}
              />
            </Field>
            <Button type="submit" className="w-full" isLoading={isSubmitting}>
              Create account
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
