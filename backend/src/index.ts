import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import workEntriesRouter from './routes/workEntries';
import workTypesRouter from './routes/workTypes';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFound';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Construction Work Journal API',
    version: process.env.APP_VERSION || '1.0.0',
  });
});

// API routes
app.use('/api/work-entries', workEntriesRouter);
app.use('/api/work-types', workTypesRouter);

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📝 Work entries API: http://localhost:${PORT}/api/work-entries`);
  console.log(`🔧 Work types API: http://localhost:${PORT}/api/work-types`);
});

export default app;