import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['general', 'hire', 'course'],
      default: 'general',
    },
    ip: { type: String },
  },
  { timestamps: true }
)

export default mongoose.model('Contact', contactSchema)