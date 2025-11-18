import { NextRequest } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';
import * as icdService from '@/lib/services/icd.service';

// GET /api/icd/categories - Get all ICD categories
export async function GET(request: NextRequest) {
  try {
    const result = await icdService.getICDCategories();

    if (!result.success) {
      return errorResponse(result.error || 'Failed to fetch categories');
    }

    return successResponse(result.data);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return errorResponse('Internal server error');
  }
}
