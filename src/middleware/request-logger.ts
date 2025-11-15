import morgan from 'morgan';
import logger from '../config/logger';

// Create a stream object with a 'write' function that will be used by morgan
const stream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

// Skip logging for production environment
const skip = () => {
  const env = process.env.NODE_ENV || 'development';
  return env === 'production';
};

/**
 * Morgan Middleware for HTTP Request Logging
 * Logs HTTP requests using the configured Winston logger.
 */
export const requestLogger = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  { stream, skip }
);
