import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDb, disconnectDb } from './utils/db';
import { logger } from './middlewares/logger';
import { errorHandler } from './middlewares/errorHandler';
import healthRouter from './routes/health';
import usersRouter from './routes/users';

dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 3001;

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use('/api', healthRouter);
app.use('/api', usersRouter);

app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDb();

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

process.on('SIGINT', async () => {
  console.log('\n⏳ Shutting down gracefully...');
  await disconnectDb();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⏳ Shutting down gracefully...');
  await disconnectDb();
  process.exit(0);
});

startServer();
