/**
 * CSV service containing business logic.
 * @module modules/csv/csv.service
 */
import fs from 'fs/promises';
import { csvHelper } from '../../utils/csv.helper.js';
import { AppError } from '../../shared/errors/AppError.js';
import { MESSAGES } from '../../constants/messages.js';

export class CsvService {
  async parse(temporaryPath) {
    if (!temporaryPath) {
      throw new AppError(MESSAGES.ERROR_TEMPORARY_PATH_REQUIRED, 400);
    }
    
    try {
      await fs.access(temporaryPath);
    } catch (err) {
      throw new AppError(MESSAGES.ERROR_FILE_NOT_FOUND, 404);
    }

    const result = await csvHelper.parseCsvFile(temporaryPath);
    return result;
  }
}
