import { Response } from 'express';

// Options for success response
interface SuccessResponseOptions {
  message?: string;
  data?: any;
}

/**
 * Sends a standardized success response.
 *
 * @param res - Express Response object
 * @param statusCode - HTTP status code (default is 200)
 * @param options - Additional options including message and data
 */
export const successResponse = (
  res: Response,
  statusCode: number = 200,
  options: SuccessResponseOptions = {}
) => {
  const { message = 'Success', data = null } = options;

  const response: any = {
    success: true,
    message,
  };

  if (data !== null) response.data = data;

  return res.status(statusCode).json(response);
};

// 200 OK - Standard success response
export const responseOk = (res: Response, data?: any, message?: string) => {
  return successResponse(res, 200, { message: message || 'Success', data });
};

// 201 Created - Resource created successfully
export const responseCreated = (res: Response, data?: any, message?: string) => {
  return successResponse(res, 201, { message: message || 'Created successfully', data });
};

// 202 Accepted - Request accepted for processing
export const responseAccepted = (res: Response, data?: any, message?: string) => {
  return successResponse(res, 202, { message: message || 'Request accepted', data });
};

// 204 No Content - Successful request with no content to return
export const responseNoContent = (res: Response) => {
  return res.status(204).send();
};
