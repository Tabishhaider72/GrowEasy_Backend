/**
 * Registers all application routes.
 * @module bootstrap/routes
 */
import { healthModule } from '../modules/health/health.module.js';
import { uploadModule } from '../modules/upload/upload.module.js';
import { csvModule } from '../modules/csv/csv.module.js';
import { pipelineModule } from '../modules/pipeline/pipeline.module.js';

/**
 * Registers module routes to the main app.
 * @param {import('express').Application} app - The Express application instance.
 */
export function registerRoutes(app) {
  app.use('/health', healthModule);
  app.use('/upload', uploadModule);
  app.use('/csv', csvModule);
  app.use('/pipeline', pipelineModule);
}
