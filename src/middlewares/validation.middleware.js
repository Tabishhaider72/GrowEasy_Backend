/**
 * Middleware for request validation.
 * @module middlewares/validation.middleware
 */
import { ValidationError } from '../shared/errors/ValidationError.js';

export const validateRequest = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    next(new ValidationError('Validation failed', result.error.errors));
    return;
  }
  req.body = result.data;
  next();
};
