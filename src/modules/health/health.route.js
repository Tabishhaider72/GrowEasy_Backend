/**
 * Routes for Health module.
 * @module modules/health/health.route
 */
import { Router } from 'express';
import { healthService } from './health.context.js';

export const healthRouter = Router();

healthRouter.get('/', (req, res) => {
  const result = healthService.check();
  res.json(result);
});
