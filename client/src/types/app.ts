export type UserRole = 'customer' | 'business' | 'admin'

export type BookingStatus = 'Pending' | 'Confirmed' | 'In progress' | 'Completed'

export interface UserSession {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface Booking {
  id: string
  customerName: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  address: string
  notes: string
  status: BookingStatus
}

export type NewBooking = Omit<Booking, 'id' | 'status'>
