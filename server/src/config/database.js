import mongoose from 'mongoose'

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.warn('MONGODB_URI is not set; using temporary in-memory booking data.')
    return false
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  console.log(`MongoDB connected to database: ${mongoose.connection.name}`)
  mongoose.connection.on('disconnected', () => console.warn('MongoDB connection lost.'))
  return true
}

export function getDatabaseMode() {
  return mongoose.connection.readyState === 1 ? 'mongodb' : 'memory-demo'
}
