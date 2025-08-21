import Agent from '../models/Agent.js';


export const createAgent = async (req, res) => {
  const { name, email, mobile, password } = req.body;
  if (!name || !email || !mobile || !password) return res.status(400).json({ message: 'All fields required' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ message: 'Invalid email format' });
  const exists = await Agent.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Agent email already exists' });
  const agent = await Agent.create({ name, email, mobile, password });
  res.status(201).json(agent);
};

export const listAgents = async (req, res) => {
  const agents = await Agent.find().sort({ createdAt: 1 });
  res.json(agents);
};
