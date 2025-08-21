import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema({
  fileName: String,
  totalItems: Number,
  distributedTo: [{ agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' }, count: Number }],
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Batch', batchSchema);
