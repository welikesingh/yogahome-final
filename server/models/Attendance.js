import mongoose from 'mongoose';

const AttendanceSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  className: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, enum: ['Present', 'Absent'], default: 'Present' }
}, { timestamps: true });

export default mongoose.model('Attendance', AttendanceSchema);
