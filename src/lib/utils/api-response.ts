import { NextResponse } from 'next/server';

export function successResponse<T>(data: T, message?: string, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(message && { message }),
    },
    { status }
  );
}

export function errorResponse(
  message: string,
  code = 'ERROR',
  status = 500,
  details?: any[]
) {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
        ...(details && { details }),
      },
    },
    { status }
  );
}

export function validationErrorResponse(details: any[]) {
  return errorResponse('Validation error', 'VALIDATION_ERROR', 400, details);
}

export function notFoundResponse(resource = 'Resource') {
  return errorResponse(`${resource} not found`, 'NOT_FOUND', 404);
}

export function unauthorizedResponse(message = 'Authentication required') {
  return errorResponse(message, 'UNAUTHORIZED', 401);
}

export function forbiddenResponse(message = 'Insufficient permissions') {
  return errorResponse(message, 'FORBIDDEN', 403);
}

export default {
  successResponse,
  errorResponse,
  validationErrorResponse,
  notFoundResponse,
  unauthorizedResponse,
  forbiddenResponse,
};
