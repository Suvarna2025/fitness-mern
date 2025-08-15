import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  scheduleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Schedule' },
  status: { type: String, enum: ['reserved','confirmed','completed','cancelled','refunded'], default: 'reserved' },
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  notes: String
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
