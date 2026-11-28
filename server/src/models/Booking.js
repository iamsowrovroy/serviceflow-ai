import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, index: true },
  phone: { type: String, required: true, trim: true, maxlength: 40 },
  service: { type: String, required: true, trim: true, maxlength: 100 },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  time: { type: String, required: true, match: /^\d{2}:\d{2}$/ },
  address: { type: String, required: true, trim: true, maxlength: 300 },
  notes: { type: String, trim: true, maxlength: 2000, default: '' },
  status: { type: String, enum: ['Pending', 'Confirmed', 'In progress', 'Completed'], default: 'Pending' },
}, {
  timestamps: true,
  versionKey: false,
  toJSON: {
    virtuals: true,
    transform(_document, result) {
      result.id = result._id.toString()
      delete result._id
      return result
    },
  },
})

export default mongoose.models.Booking ?? mongoose.model('Booking', bookingSchema)
