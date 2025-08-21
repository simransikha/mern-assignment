import Lead from '../models/Lead.js';

export const getLeadsByAgent = async (req, res) => {
  const { agentId } = req.params;
  const leads = await Lead.find({ agent: agentId }).sort({ createdAt: -1 });
  res.json(leads);
};

export const getLeadsByBatch = async (req, res) => {
  const { batchId } = req.params;
  const leads = await Lead.find({ batchId }).populate('agent', 'name email');
  res.json(leads);
};
