/**
 * Upload service containing business logic.
 * @module modules/upload/upload.service
 */
import { AppError } from '../../shared/errors/AppError.js';
import { MESSAGES } from '../../constants/messages.js';

export class UploadService {
  processUpload(fileData) {
    if (!fileData) {
      throw new AppError(MESSAGES.ERROR_FILE_REQUIRED, 400);
    }
    
    return {
      originalName: fileData.originalname,
      filename: fileData.filename,
      mimeType: fileData.mimetype,
      size: fileData.size,
      uploadedAt: new Date().toISOString(),
      temporaryPath: fileData.path
    };
  }
}
