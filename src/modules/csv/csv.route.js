/**
 * Routes for CSV module.
 * @module modules/csv/csv.route
 */
import { Router } from 'express';
import { csvService } from './csv.context.js';
import { MESSAGES } from '../../constants/messages.js';
import { ValidationError } from '../../shared/errors/ValidationError.js';

export const csvRouter = Router();

csvRouter.post('/parse', async (req, res, next) => {
  try {
    const { temporaryPath } = req.body;
    if (!temporaryPath) {
      throw new ValidationError(MESSAGES.ERROR_TEMPORARY_PATH_REQUIRED);
    }

    const data = await csvService.parse(temporaryPath);
    
    res.json({
      success: true,
      message: MESSAGES.CSV_PARSE_SUCCESS,
      data
    });
  } catch (err) {
    next(err);
  }
});
