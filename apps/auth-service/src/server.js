import { createLogger } from '@boarding-finder/shared';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import app from './app.js';

const logger = createLogger('auth-service');

async function start() {
  try {
    await connectDB();

    app.listen(env.port, () => {
      logger.info(`Auth service running on port ${env.port}`);
    });
  } catch (error) {
    logger.error('Failed to start auth service', { error: error.message });
    process.exit(1);
  }
}

start();
