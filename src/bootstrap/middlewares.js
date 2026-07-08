/**
 * Registers global error and not-found middlewares.
 * @module bootstrap/middlewares
 */
import { notFoundMiddleware } from '../middlewares/not-found.middleware.js';
import { errorMiddleware } from '../middlewares/error.middleware.js';
import { requestLoggerMiddleware } from '../middlewares/request.middleware.js';

/**
 * Registers final middlewares.
 * @param {import('express').Application} app - The Express application instance.
 */
export function registerMiddlewares(app) {
  app.use(requestLoggerMiddleware);
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);
}
