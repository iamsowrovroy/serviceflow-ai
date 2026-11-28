import { randomUUID } from 'node:crypto'
import mongoose from 'mongoose'
import Booking from '../models/Booking.js'

const bookings = [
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

export async function listBookings(customerEmail = null) {
  if (mongoose.connection.readyState === 1) {
    return Booking.find(customerEmail ? { email: customerEmail } : {}).sort({ createdAt: -1 })
  }
  return customerEmail ? bookings.filter((booking) => booking.email === customerEmail) : bookings
}

export async function addBooking(input) {
  if (mongoose.connection.readyState === 1) {
    return Booking.create(input)
  }
  const booking = { ...input, id: `SF-${randomUUID().slice(0, 8)}`, status: 'Pending' }
  bookings.unshift(booking)
  return booking
}

export async function changeBookingStatus(id, status) {
  if (mongoose.connection.readyState === 1) {
    return Booking.findByIdAndUpdate(id, { status }, { new: true, runValidators: true })
  }
  const booking = bookings.find((item) => item.id === id)
  if (!booking) return null
  booking.status = status
  return booking
}
