import { NextRequest } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';
import * as codingService from '@/lib/services/coding.service';

// POST /api/coding/validate - Validate and save coding results
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.recordId || !body.results) {
      return errorResponse('recordId and results are required', 'VALIDATION_ERROR', 400);
    }

    // TODO: Get validatedBy from session
    const validationData = {
      ...body,
      validatedBy: body.validatedBy || '00000000-0000-0000-0000-000000000000',
    };

    const result = await codingService.validateCodingResults(validationData);

    if (!result.success) {
      return errorResponse(result.error || 'Validation failed');
    }

    return successResponse(result.data, 'Coding results validated successfully');
  } catch (error) {
    console.error('Error validating coding results:', error);
    return errorResponse('Internal server error');
  }
}
