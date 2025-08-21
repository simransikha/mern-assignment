import mongoose from 'mongoose';

const agentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  mobile: { type: String, required: true }, // include country code like +91...
  password: { type: String, required: true } // store hashed in real apps (hash optional for test)
}, { timestamps: true });

export default mongoose.model('Agent', agentSchema);
