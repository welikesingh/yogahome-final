import mongoose from 'mongoose';

const ClassSchema = new mongoose.Schema({
  className: { type: String, required: true },
  instructor: { type: String, required: true }, // store instructor name for simplicity
  time: { type: String, required: true },       // "07:00"
  date: { type: String, required: true },       // "YYYY-MM-DD"
  capacity: { type: Number, default: 20 },
  enrolled: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Class', ClassSchema);
