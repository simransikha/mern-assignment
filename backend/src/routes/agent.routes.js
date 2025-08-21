import { Router } from 'express';
import { createAgent, listAgents } from '../controllers/agent.controller.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

router.post('/', protect, adminOnly, createAgent);
router.get('/', protect, adminOnly, listAgents);

export default router;
