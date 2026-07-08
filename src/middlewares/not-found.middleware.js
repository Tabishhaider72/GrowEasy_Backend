/**
 * Middleware for handling 404 Not Found errors.
 * @module middlewares/not-found.middleware
 */
export const notFoundMiddleware = (req, res) => {
  res.status(404).json({ error: 'Not Found' });
};
