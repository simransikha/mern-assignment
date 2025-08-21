import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  notes: { type: String, default: '' },
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', required: true },
  batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true }
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);
