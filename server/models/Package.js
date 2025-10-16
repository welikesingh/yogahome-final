import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: String, default: '' },
  classes: { type: Number, default: 0 },
  description: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Package', PackageSchema);
