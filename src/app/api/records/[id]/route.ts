import { NextRequest } from 'next/server';
import { successResponse, errorResponse, notFoundResponse } from '@/lib/utils/api-response';
import * as recordService from '@/lib/services/record.service';

// GET /api/records/[id] - Get record by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const result = await recordService.getRecordById(params.id);

    if (!result.success) {
      return notFoundResponse('Record');
    }

    return successResponse(result.data);
  } catch (error) {
    console.error('Error fetching record:', error);
    return errorResponse('Internal server error');
  }
}

// PUT /api/records/[id] - Update record
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const result = await recordService.updateRecord(params.id, body);

    if (!result.success) {
      return notFoundResponse('Record');
    }

    return successResponse(result.data, 'Record updated successfully');
  } catch (error) {
    console.error('Error updating record:', error);
    return errorResponse('Internal server error');
  }
}

// DELETE /api/records/[id] - Delete record
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const result = await recordService.deleteRecord(params.id);

    if (!result.success) {
      return notFoundResponse('Record');
    }

    return successResponse(null, result.message);
  } catch (error) {
    console.error('Error deleting record:', error);
    return errorResponse('Internal server error');
  }
}
