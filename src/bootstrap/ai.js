/**
 * Initializes and exports the AI client instance.
 * @module bootstrap/ai
 */
import { GoogleGenAI } from '@google/genai';
import { aiConfig } from '../configs/ai.config.js';
import { AppError } from '../shared/errors/AppError.js';

if (!aiConfig.apiKey) {
  throw new AppError('Gemini API initialization failed: GEMINI_API_KEY is missing from environment variables.', 500);
}

export const aiClient = new GoogleGenAI({ apiKey: aiConfig.apiKey });
