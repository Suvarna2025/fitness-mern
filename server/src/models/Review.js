import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  trainerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer' },
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  rating: Number,
  comment: String
}, { timestamps: true });

export default mongoose.model('Review', reviewSchema);
