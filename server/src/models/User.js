import mongoose from 'mongoose';

const preferencesSchema = new mongoose.Schema({
  classTypes: [String],
  durations: [Number],
  timeOfDay: [String],
  difficulty: [String],
}, { _id: false });

const userSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'trainer', 'admin'], default: 'user' },
  name: String,
  email: { type: String, unique: true },
  phone: String,
  passwordHash: String,
  avatarUrl: String,
  goals: [String],
  preferences: preferencesSchema
}, { timestamps: true });

export default mongoose.model('User', userSchema);
