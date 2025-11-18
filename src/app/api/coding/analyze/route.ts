import { NextRequest } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';
import * as codingService from '@/lib/services/coding.service';

// POST /api/coding/analyze - Analyze medical record with NLP
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.recordId) {
      return errorResponse('recordId is required', 'VALIDATION_ERROR', 400);
    }

    const result = await codingService.analyzeRecord(body.recordId);

    if (!result.success) {
      return errorResponse(result.error || 'Analysis failed');
    }

    return successResponse(result.data);
  } catch (error) {
    console.error('Error analyzing record:', error);
    return errorResponse('Internal server error');
  }
}
