import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import agentRoutes from './routes/agent.routes.js';
import uploadRoutes from './routes/upload.routes.js';
import leadRoutes from './routes/lead.routes.js';
import { errorHandler, notFound } from './middleware/error.js';

dotenv.config();

const app = express();
const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174'];
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/leads', leadRoutes);

app.use(notFound);
app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`API running on http://localhost:${process.env.PORT}`);
    });
  })
  .catch(err => console.error('Mongo error:', err));
