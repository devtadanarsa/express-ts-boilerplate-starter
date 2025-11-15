import { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';

/**
 * Custom Error class to represent application-specific errors.
 * Includes a status code and a flag to indicate if the error is operational.
 */
export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Express error-handling middleware to handle all errors in the application.
 * Differentiates between operational errors and programming errors.
 */
export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    logger.error(`${err.statusCode} - ${err.message} - ${req.originalUrl} - ${req.method}`);

    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  logger.error(`500 - ${err.message} - ${req.originalUrl} - ${req.method}`, {
    stack: err.stack,
  });

  return res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
};

// Middleware to handle 404 Route Not Found errors
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`,
  });
};
