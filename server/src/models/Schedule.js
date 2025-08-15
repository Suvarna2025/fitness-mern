import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  trainerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer' },
  startTime: Date,
  endTime: Date,
  capacity: Number,
  spotsLeft: Number,
  location: { type: String, enum: ['online', 'studio'], default: 'online' },
  link: String,
  address: String,
  status: { type: String, enum: ['open','full','cancelled'], default: 'open' }
}, { timestamps: true });

export default mongoose.model('Schedule', scheduleSchema);
