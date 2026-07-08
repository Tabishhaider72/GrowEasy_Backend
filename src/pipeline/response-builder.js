import { AppError } from '../shared/errors/AppError.js';

export class ResponseBuilder {
  /**
   * Extracts, parses, and normalizes the JSON response from the AI model.
   * Pure function, handles Markdown extraction and payload normalization.
   *
   * @param {string} rawResponse - The raw string response from Gemini.
   * @returns {Object} Normalized response object (e.g., { records: [...] }).
   */
  buildResponse(rawResponse) {
    if (!rawResponse || typeof rawResponse !== 'string' || rawResponse.trim() === '') {
      throw new AppError('Empty response received from AI model', 500);
    }

    let jsonString = rawResponse.trim();

    // Safely extract content inside markdown fences if present
    const startJson = jsonString.indexOf('```json');
    const startGeneric = jsonString.indexOf('```');
    
    if (startJson !== -1) {
      const end = jsonString.lastIndexOf('```');
      if (end !== -1 && end > startJson) {
        jsonString = jsonString.substring(startJson + 7, end).trim();
      }
    } else if (startGeneric !== -1) {
      const end = jsonString.lastIndexOf('```');
      // Ensure we don't accidentally match the same starting fence
      if (end !== -1 && end > startGeneric + 3) {
        jsonString = jsonString.substring(startGeneric + 3, end).trim();
      }
    }

    let parsed;
    try {
      parsed = JSON.parse(jsonString);
    } catch (error) {
      throw new AppError('Invalid JSON response from AI model', 500, error.message);
    }

    // Normalize structure to always return an object containing 'records'
    if (Array.isArray(parsed)) {
      return { records: parsed };
    }

    if (parsed && typeof parsed === 'object') {
      return parsed;
    }

    throw new AppError('Malformed payload structure from AI model', 500);
  }
}
