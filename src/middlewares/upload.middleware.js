/**
 * Middleware for handling file uploads.
 * @module middlewares/upload.middleware
 */
import { uploadConfig } from '../configs/multer.js';
import { AppError } from '../shared/errors/AppError.js';
import { ValidationError } from '../shared/errors/ValidationError.js';
import { MESSAGES } from '../constants/messages.js';

const upload = uploadConfig.single('file');

export const uploadMiddleware = (req, res, next) => {
  upload(req, res, (err) => {
    if (err) {
      if (err.message === 'INVALID_FILE_TYPE') {
        return next(new ValidationError(MESSAGES.ERROR_INVALID_FILE_TYPE));
      }
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(new ValidationError(MESSAGES.ERROR_FILE_TOO_LARGE));
      }
      return next(new AppError(MESSAGES.ERROR_UPLOAD_FAILED, 500, err.message));
    }
    
    if (!req.file) {
      return next(new ValidationError(MESSAGES.ERROR_FILE_REQUIRED));
    }
    
    next();
  });
};
