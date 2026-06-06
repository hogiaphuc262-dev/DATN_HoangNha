import dotenv from 'dotenv';
dotenv.config();

import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { connectDB } from './config/database';
import router from './router/index';
import { errorHandler } from './middlewares/errorHandler';

const PORT = process.env.PORT || 3001;
const app: Express = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect Database
connectDB();

// Routes
router(app);

// Health check
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Hoàng Nhã Store - Backend API',
    version: '1.0.0',
    status: 'running'
  });
});

// Error Handler
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`\n🚀 Server đã được chạy trên PORT ${PORT}`);
  console.log(`📌 API URL: http://localhost:${PORT}`);
  console.log(`📚 Docs: http://localhost:${PORT}/api`);
});
