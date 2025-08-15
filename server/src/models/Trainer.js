import mongoose from 'mongoose';

const availabilitySchema = new mongoose.Schema({
  dayOfWeek: Number,
  slots: [{ start: String, end: String }]
}, { _id: false });

const trainerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  qualifications: [String],
  specialties: [String],
  bio: String,
  introVideoUrl: String,
  photos: [String],
  ratingAvg: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  hourlyRate: Number,
  availability: [availabilitySchema]
}, { timestamps: true });

export default mongoose.model('Trainer', trainerSchema);
