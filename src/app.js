/**
 * Main application entry point
 */
import { env } from './configs/env.js'; // Must be first to ensure dotenv is loaded before other imports
import express from 'express';
import { bootstrapExpress } from './bootstrap/express.js';
import { registerRoutes } from './bootstrap/routes.js';
import { registerMiddlewares } from './bootstrap/middlewares.js';
import { logger } from './configs/logger.js';

const app = express();

bootstrapExpress(app);
registerRoutes(app);
registerMiddlewares(app);

const PORT = env.PORT || 3000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
  });
}

export default app;
