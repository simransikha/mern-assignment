import { Router } from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { getLeadsByAgent, getLeadsByBatch } from '../controllers/lead.controller.js';

const router = Router();

router.get('/agent/:agentId', protect, adminOnly, getLeadsByAgent);
router.get('/batch/:batchId', protect, adminOnly, getLeadsByBatch);

export default router;
