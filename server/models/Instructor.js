import mongoose from 'mongoose';

const InstructorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  experience: { type: String, default: '' },
  email: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Instructor', InstructorSchema);
