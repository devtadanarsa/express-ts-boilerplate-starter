import { Request, Response, NextFunction } from 'express';

/**
 * A utility function to handle asynchronous route handlers in Express.
 * It ensures that any errors thrown in the async function are passed to the next middleware.
 *
 * @param fn - An asynchronous function that handles an Express request.
 * @returns A new function that wraps the original function and handles errors.
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
