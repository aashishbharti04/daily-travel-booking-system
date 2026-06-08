// Shared application types, kept in sync with the backend Pydantic schemas.

export type DriverPreference = 'any' | 'male' | 'female'

export interface Account {
  id: number
  phone_number: string
  name: string
  created_at: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
  account: Account
}

export interface Booking {
  id: number
  origin: string
  destination: string
  depart_time: string
  driver_preference: string
  urgent: boolean
  distance_km: number | null
  fare: number | null
  created_at: string
}

export interface BookingInput {
  origin: string
  destination: string
  depart_time: string
  driver_preference: DriverPreference
  urgent: boolean
}

export interface BillingResponse {
  distance_km: number
  rate_per_km: number
  fare: number
  currency_code: string
  currency_symbol: string
}
