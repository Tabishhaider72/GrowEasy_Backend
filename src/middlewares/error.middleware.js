/**
 * Global error handling middleware.
 * @module middlewares/error.middleware
 */
import { logger } from '../configs/logger.js';
import { AppError } from '../shared/errors/AppError.js';

export const errorMiddleware = (err, req, res, next) => {
  logger.error(err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
      details: err.details,
    });
  }

  res.status(500).json({ error: 'Internal Server Error' });
};
