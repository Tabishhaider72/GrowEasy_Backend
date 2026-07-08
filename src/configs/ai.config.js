/**
 * AI Provider configuration.
 * @module configs/ai.config
 */
import { env } from './env.js';

export const aiConfig = {
  provider: 'google',
  apiKey: env.GEMINI_API_KEY,
  modelName: env.GEMINI_MODEL || 'gemini-2.5-flash',
  timeoutMs: env.GEMINI_TIMEOUT ? parseInt(env.GEMINI_TIMEOUT, 10) : 30000,
  maxRetries: 3
};
