import { NextRequest } from 'next/server';
import { successResponse, errorResponse } from '@/lib/utils/api-response';
import * as recordService from '@/lib/services/record.service';

// GET /api/records - Get all records with filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const filters = {
      status: searchParams.get('status') || undefined,
      search: searchParams.get('search') || undefined,
      dateFrom: searchParams.get('dateFrom')
        ? new Date(searchParams.get('dateFrom')!)
        : undefined,
      dateTo: searchParams.get('dateTo') ? new Date(searchParams.get('dateTo')!) : undefined,
    };

    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 100);

    const result = await recordService.getRecords(filters, page, limit);

    if (!result.success) {
      return errorResponse(result.error || 'Failed to fetch records');
    }

    return successResponse(result.data);
  } catch (error) {
    console.error('Error fetching records:', error);
    return errorResponse('Internal server error');
  }
}

// POST /api/records - Create a new record
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    const requiredFields = ['patientName', 'patientId', 'mrn', 'dateOfService', 'clinicalNotes', 'chiefComplaint'];
    const missingFields = requiredFields.filter(field => !body[field]);

    if (missingFields.length > 0) {
      return errorResponse(
        'Missing required fields',
        'VALIDATION_ERROR',
        400,
        missingFields.map(field => ({ field, message: `${field} is required` }))
      );
    }

    // TODO: Get userId from session/auth
    const recordData = {
      ...body,
      userId: body.userId || '00000000-0000-0000-0000-000000000000', // Temporary placeholder
    };

    const result = await recordService.createRecord(recordData);

    if (!result.success) {
      return errorResponse(result.error || 'Failed to create record');
    }

    return successResponse(result.data, 'Record created successfully', 201);
  } catch (error) {
    console.error('Error creating record:', error);
    return errorResponse('Internal server error');
  }
}
