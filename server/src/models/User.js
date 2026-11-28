import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  passwordHash: { type: String, select: false },
  googleSubject: { type: String, select: false },
  role: { type: String, enum: ['customer', 'business', 'admin'], default: 'customer' },
}, { timestamps: true, versionKey: false })

userSchema.index({ email: 1 }, { unique: true })
userSchema.index({ googleSubject: 1 }, { unique: true, sparse: true })

export default mongoose.models.User ?? mongoose.model('User', userSchema)
