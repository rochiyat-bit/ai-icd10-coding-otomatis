import { NextRequest } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';
import * as icdService from '@/lib/services/icd.service';

// GET /api/icd/search - Search ICD codes
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const query = searchParams.get('q') || '';
    const type = searchParams.get('type') as 'diagnosis' | 'procedure' | undefined;
    const category = searchParams.get('category') || undefined;
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);

    const result = await icdService.searchICDCodes({
      query,
      type,
      category,
      limit,
    });

    if (!result.success) {
      return errorResponse(result.error || 'Search failed');
    }

    return successResponse(result.data);
  } catch (error) {
    console.error('Error searching ICD codes:', error);
    return errorResponse('Internal server error');
  }
}
