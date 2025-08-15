import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  provider: { type: String, enum: ['stripe', 'razorpay'] },
  providerPaymentId: String,
  amount: Number,
  currency: String,
  status: { type: String, enum: ['requires_payment','paid','failed','refunded'], default: 'requires_payment' },
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  webhookRaw: Object
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
