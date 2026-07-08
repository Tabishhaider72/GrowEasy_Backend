/**
 * AI Processing Error.
 */
import { AppError } from './AppError.js';

export class AIError extends AppError {
  constructor(message, details = null) {
    super(message, 502, details);
  }
}
