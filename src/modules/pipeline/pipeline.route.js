import { Router } from 'express';
import os from 'os';
import path from 'path';
import { pipelineService } from './pipeline.context.js';
import { AppError } from '../../shared/errors/AppError.js';

export const pipelineRouter = Router();

// POST /pipeline/import
pipelineRouter.post('/import', async (req, res, next) => {
  try {
    const uploadMetadata = req.body;
    
    // Request Validation
    if (!uploadMetadata || typeof uploadMetadata !== 'object') {
      throw new AppError('Invalid request body.', 400);
    }
    
    if (!uploadMetadata.temporaryPath || typeof uploadMetadata.temporaryPath !== 'string') {
      throw new AppError('temporaryPath is required and must be a string.', 400);
    }

    // Secure File Access (Path Traversal Prevention)
    const rawPath = uploadMetadata.temporaryPath;
    const resolvedPath = path.resolve(rawPath);
    const allowedDir = path.resolve(os.tmpdir());

    // Ensure path resolves inside the strictly allowed os temp directory
    if (!resolvedPath.startsWith(allowedDir)) {
      throw new AppError('Invalid file path. Access denied.', 403);
    }
    
    // Block explicit traversal strings just in case
    if (rawPath.includes('../') || rawPath.includes('..\\')) {
      throw new AppError('Invalid file path. Path traversal detected.', 403);
    }

    // Replace payload with safe absolute path
    uploadMetadata.temporaryPath = resolvedPath;
    
    // Invoke the thin service
    const result = await pipelineService.runImport(uploadMetadata);
    
    // Return standard API response structure
    return res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    // Forward exceptions to the global error handling middleware
    next(error);
  }
});
