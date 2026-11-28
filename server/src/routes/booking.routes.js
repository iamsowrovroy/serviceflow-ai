import { Router } from 'express'
import { addBooking, changeBookingStatus, listBookings } from '../data/bookingStore.js'
import { authEnabled, requireAuth, requireDatabase } from '../middleware/auth.js'

const router = Router()
const requiredFields = ['customerName', 'email', 'phone', 'service', 'date', 'time', 'address']
const allowedStatuses = ['Pending', 'Confirmed', 'In progress', 'Completed']

if (authEnabled()) router.use(requireDatabase, requireAuth)

router.get('/', async (request, response) => {
  const customerEmail = authEnabled() && request.user.role === 'customer' ? request.user.email : null
  response.json(await listBookings(customerEmail))
})

router.post('/', async (request, response) => {
  if (authEnabled() && request.user.role !== 'customer') {
    return response.status(403).json({ error: 'Only customer accounts can create a booking.' })
  }
  const input = request.body ?? {}
  const missing = requiredFields.filter((field) => typeof input[field] !== 'string' || !input[field].trim())
  if (missing.length) {
    return response.status(400).json({ error: `Required fields: ${missing.join(', ')}` })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    return response.status(400).json({ error: 'Enter a valid email address.' })
  }

  const booking = await addBooking({
    customerName: input.customerName.trim(), email: input.email.trim(), phone: input.phone.trim(),
    service: input.service.trim(), date: input.date, time: input.time, address: input.address.trim(),
    notes: typeof input.notes === 'string' ? input.notes.trim() : '',
  })
  response.status(201).json(booking)
})

router.patch('/:id/status', async (request, response) => {
  if (authEnabled() && !['business', 'admin'].includes(request.user.role)) {
    return response.status(403).json({ error: 'Only business owners can update booking status.' })
  }
  const { status } = request.body ?? {}
  if (!allowedStatuses.includes(status)) {
    return response.status(400).json({ error: `Status must be one of: ${allowedStatuses.join(', ')}` })
  }
  const booking = await changeBookingStatus(request.params.id, status)
  if (!booking) return response.status(404).json({ error: 'Booking not found.' })
  response.json(booking)
})

export default router
