/**
 * Routes for Upload module.
 * @module modules/upload/upload.route
 */
import { Router } from 'express';
import { uploadService } from './upload.context.js';
import { uploadMiddleware } from '../../middlewares/upload.middleware.js';
import { MESSAGES } from '../../constants/messages.js';

export const uploadRouter = Router();

uploadRouter.post('/', uploadMiddleware, (req, res, next) => {
  try {
    const data = uploadService.processUpload(req.file);
    res.status(200).json({
      success: true,
      message: MESSAGES.UPLOAD_SUCCESS,
      data
    });
  } catch (err) {
    next(err);
  }
});
