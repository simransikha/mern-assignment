import { Router } from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import { uploader, uploadAndDistribute } from '../controllers/upload.controller.js';

const router = Router();

router.post('/', protect, adminOnly, uploader.single('file'), uploadAndDistribute);

export default router;
