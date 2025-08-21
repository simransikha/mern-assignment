import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Agent from '../models/Agent.js';
import Lead from '../models/Lead.js';
import Batch from '../models/Batch.js';
import { parseFile, validateRows } from '../utils/csv.js';
import { distributeEqually } from '../utils/distribute.js';

const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const allowed = ['.csv', '.xlsx', '.xls'];
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) cb(null, true);
  else cb(new Error('Only csv, xlsx, xls allowed'), false);
};

export const uploader = multer({ storage, fileFilter });


export const uploadAndDistribute = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'File required' });
    const ext = path.extname(req.file.originalname).toLowerCase();
    if (!['.csv', '.xlsx', '.xls'].includes(ext)) return res.status(400).json({ message: 'Only csv, xlsx, xls allowed' });

    const rawRows = await parseFile(req.file.path, req.file.originalname);
    const items = validateRows(rawRows);
    if (!items || items.length === 0) return res.status(400).json({ message: 'No valid rows found in file' });

    const agents = await Agent.find().sort({ createdAt: 1 });
    if (agents.length < 1) return res.status(400).json({ message: 'Add at least 1 agent' });

    const buckets = distributeEqually(items, agents);

    // Create batch metadata
    const batch = await Batch.create({
      fileName: req.file.originalname,
      totalItems: items.length,
      distributedTo: buckets.map(b => ({ agent: b.agent._id, count: b.items.length })),
      uploadedBy: req.user._id
    });

    // Save leads
    const docs = buckets.flatMap(b => b.items.map(it => ({
      firstName: it.firstName,
      phone: it.phone,
      notes: it.notes || '',
      agent: b.agent._id,
      batchId: batch._id
    })));
    await Lead.insertMany(docs);

    res.json({ message: 'Uploaded & distributed', batchId: batch._id, distribution: batch.distributedTo });
  } catch (e) {
    res.status(400).json({ message: e.message });
  } finally {
    if (req.file) fs.unlink(req.file.path, () => {});
  }
};
