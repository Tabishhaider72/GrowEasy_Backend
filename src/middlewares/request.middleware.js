/**
 * Middleware for request logging and tracking.
 * @module middlewares/request.middleware
 */
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../configs/logger.js';

export const requestLoggerMiddleware = (req, res, next) => {
  req.requestId = uuidv4();
  logger.info({ requestId: req.requestId, method: req.method, url: req.url });
  next();
};
