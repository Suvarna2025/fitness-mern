import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
  title: String,
  type: String,
  durationMin: Number,
  difficulty: String,
  description: String,
  trainerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer' },
  maxCapacity: Number,
  media: { cover: String, gallery: [String] },
  tags: [String],
  price: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Class', classSchema);
