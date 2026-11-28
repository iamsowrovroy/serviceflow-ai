import 'dotenv/config'
import app from './app.js'
import { connectDatabase } from './config/database.js'

const port = Number(process.env.PORT) || 5000
const host = process.env.HOST || '127.0.0.1'

try {
  if (process.env.AUTH_ENABLED === 'true' && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)) {
    throw new Error('Set JWT_SECRET to a random value with at least 32 characters before enabling authentication.')
  }
  await connectDatabase()
  app.listen(port, host, () => {
    console.log(`ServiceFlow API listening at http://${host}:${port}`)
  })
} catch (error) {
  console.error(`Could not connect to MongoDB: ${error.message}`)
  process.exit(1)
}
