import { Router, Request, Response } from 'express';
import logger from '../config/logger';
import { asyncHandler } from '../utils/async-handler';
import { AppError } from '../middleware/error-handler';
import { responseOk } from '../middleware/success-handler';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req: Request, res: Response) => {
    logger.info('Health check endpoint accessed');

    responseOk(res, {
      message: 'API is running',
      timestamp: new Date().toISOString(),
    });
  })
);

router.get(
  '/test-error',
  asyncHandler(async (_req: Request, _res: Response) => {
    throw new AppError('This is a test error', 400);
  })
);

export default router;
