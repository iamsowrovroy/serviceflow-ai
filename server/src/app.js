import cors from 'cors'
import express from 'express'
import bookingRouter from './routes/booking.routes.js'
import authRouter from './routes/auth.routes.js'
import healthRouter from './routes/health.routes.js'

const app = express()
const allowedOrigin = process.env.CLIENT_URL ?? 'http://127.0.0.1:5173'

app.use(cors({ origin: allowedOrigin, credentials: true }))
app.use(express.json({ limit: '1mb' }))

app.get('/', (_request, response) => {
  response.json({ service: 'ServiceFlow API', health: '/api/health' })
})

app.use('/api/health', healthRouter)
app.use('/api/auth', authRouter)
app.use('/api/bookings', bookingRouter)

app.use((_request, response) => {
  response.status(404).json({ error: 'Route not found' })
})

app.use((error, _request, response, _next) => {
  console.error(error)
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return response.status(400).json({ error: error.message })
  }
  response.status(Number.isInteger(error.status) ? error.status : 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : error.message,
  })
})

export default app
