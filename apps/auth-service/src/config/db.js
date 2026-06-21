import mongoose from 'mongoose';
import { createLogger } from '@boarding-finder/shared';
import { env } from './env.js';

const logger = createLogger('auth-service');

/**
 * Connect to MongoDB with standard connection options.
 */
export async function connectDB() {
  mongoose.set('strictQuery', true);

  await mongoose.connect(env.mongodbUri);

  logger.info('Connected to MongoDB');
}

export async function disconnectDB() {
  await mongoose.disconnect();
  logger.info('Disconnected from MongoDB');
}

export { mongoose };
