import type { Booking, BookingStatus, NewBooking, UserRole, UserSession } from '../types/app'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api'
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== 'false'
const DEMO_LOGIN = import.meta.env.VITE_DEMO_LOGIN !== 'false'
const BOOKINGS_KEY = 'serviceflow.demo.bookings'
const SESSION_KEY = 'serviceflow.demo.session'

const sampleBookings: Booking[] = [
  {
    id: 'SF-1042', customerName: 'Maya Rahman', email: 'maya@example.com', phone: '555-0142',
    service: 'House cleaning', date: '2026-12-02', time: '09:30', address: '24 Lakeview Road',
    notes: 'Please call on arrival.', status: 'Confirmed',
  },
  {
    id: 'SF-1038', customerName: 'Arif Hasan', email: 'arif@example.com', phone: '555-0188',
    service: 'Plumbing', date: '2026-12-04', time: '14:00', address: '8 Garden Lane',
    notes: 'Kitchen sink inspection.', status: 'Pending',
  },
]

function readDemoBookings(): Booking[] {
  const saved = localStorage.getItem(BOOKINGS_KEY)
  return saved ? JSON.parse(saved) as Booking[] : sampleBookings
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })

  if (!response.ok) {
    const result = await response.json().catch(() => null) as { error?: string } | null
    throw new Error(result?.error || `Request failed (${response.status})`)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export async function signIn(email: string, password: string, role: UserRole): Promise<UserSession> {
  if (DEMO_LOGIN) {
    if (!email.includes('@') || password.length < 6) {
      throw new Error('Use a valid email and a password with at least 6 characters.')
    }
    const session: UserSession = { id: 'demo-user', name: email.split('@')[0], email, role }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return session
  }

  const result = await request<{ user: UserSession }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  localStorage.setItem(SESSION_KEY, JSON.stringify(result.user))
  return result.user
}

export async function registerAccount(name: string, email: string, password: string, role: UserRole): Promise<UserSession> {
  if (DEMO_LOGIN) {
    if (!email.includes('@') || password.length < 10 || name.trim().length < 2) {
      throw new Error('Enter your name, a valid email, and a password with at least 10 characters.')
    }
    const session: UserSession = { id: 'demo-user', name: name.trim(), email, role }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return session
  }

  const result = await request<{ user: UserSession }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, role }),
  })
  localStorage.setItem(SESSION_KEY, JSON.stringify(result.user))
  return result.user
}

export async function signInWithGoogle(credential: string, role: UserRole): Promise<UserSession> {
  if (DEMO_LOGIN) throw new Error('Google sign-in needs real authentication enabled in the local environment.')
  const result = await request<{ user: UserSession }>('/auth/google', {
    method: 'POST',
    body: JSON.stringify({ credential, role }),
  })
  localStorage.setItem(SESSION_KEY, JSON.stringify(result.user))
  return result.user
}

export async function getCurrentSession(): Promise<UserSession> {
  if (DEMO_LOGIN) {
    const session = getSession()
    if (!session) throw new Error('Please sign in to continue.')
    return session
  }
  const result = await request<{ user: UserSession }>('/auth/me')
  localStorage.setItem(SESSION_KEY, JSON.stringify(result.user))
  return result.user
}

export async function getBookings(): Promise<Booking[]> {
  return DEMO_MODE ? readDemoBookings() : request<Booking[]>('/bookings')
}

export async function createBooking(input: NewBooking): Promise<Booking> {
  if (!DEMO_MODE) {
    return request<Booking>('/bookings', { method: 'POST', body: JSON.stringify(input) })
  }

  const booking: Booking = { ...input, id: `SF-${Date.now().toString().slice(-6)}`, status: 'Pending' }
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify([booking, ...readDemoBookings()]))
  return booking
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<Booking> {
  if (!DEMO_MODE) {
    return request<Booking>(`/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) })
  }

  const updated = readDemoBookings().map((booking) => booking.id === id ? { ...booking, status } : booking)
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated))
  const booking = updated.find((item) => item.id === id)
  if (!booking) throw new Error('Booking was not found.')
  return booking
}

export function getSession(): UserSession | null {
  const saved = localStorage.getItem(SESSION_KEY)
  return saved ? JSON.parse(saved) as UserSession : null
}

export async function signOut(): Promise<void> {
  if (!DEMO_LOGIN) await request<void>('/auth/logout', { method: 'POST' })
  localStorage.removeItem(SESSION_KEY)
}

export const isDemoMode = DEMO_MODE
export const isDemoLogin = DEMO_LOGIN
export const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''
