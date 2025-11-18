import { MedicalRecord, User, CodingResult, ICDCode } from '@/models';
import { Op } from 'sequelize';

export interface CreateRecordData {
  patientName: string;
  patientId: string;
  mrn: string;
  dateOfService: Date;
  clinicalNotes: string;
  chiefComplaint: string;
  diagnosis?: string;
  procedures?: string;
  additionalNotes?: string;
  userId: string;
}

export interface UpdateRecordData {
  patientName?: string;
  patientId?: string;
  dateOfService?: Date;
  clinicalNotes?: string;
  chiefComplaint?: string;
  diagnosis?: string;
  procedures?: string;
  additionalNotes?: string;
  status?: 'pending' | 'processing' | 'coded' | 'validated' | 'archived';
}

export interface RecordFilters {
  status?: string;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
  userId?: string;
}

export async function createRecord(data: CreateRecordData) {
  try {
    const record = await MedicalRecord.create(data);
    return { success: true, data: record };
  } catch (error) {
    throw new Error(`Failed to create record: ${error}`);
  }
}

export async function getRecordById(id: string) {
  try {
    const record = await MedicalRecord.findByPk(id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email'],
        },
        {
          model: CodingResult,
          as: 'codingResults',
          include: [
            {
              model: ICDCode,
              as: 'icdCode',
            },
            {
              model: User,
              as: 'validator',
              attributes: ['id', 'name', 'email'],
            },
          ],
        },
      ],
    });

    if (!record) {
      return { success: false, error: 'Record not found' };
    }

    return { success: true, data: record };
  } catch (error) {
    throw new Error(`Failed to fetch record: ${error}`);
  }
}

export async function getRecords(filters: RecordFilters, page = 1, limit = 20) {
  try {
    const where: any = {};

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.dateFrom || filters.dateTo) {
      where.dateOfService = {};
      if (filters.dateFrom) where.dateOfService[Op.gte] = filters.dateFrom;
      if (filters.dateTo) where.dateOfService[Op.lte] = filters.dateTo;
    }

    if (filters.search) {
      where[Op.or] = [
        { patientName: { [Op.iLike]: `%${filters.search}%` } },
        { mrn: { [Op.iLike]: `%${filters.search}%` } },
        { patientId: { [Op.iLike]: `%${filters.search}%` } },
      ];
    }

    if (filters.userId) {
      where.userId = filters.userId;
    }

    const offset = (page - 1) * limit;

    const { rows: records, count: total } = await MedicalRecord.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    return {
      success: true,
      data: {
        records,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      },
    };
  } catch (error) {
    throw new Error(`Failed to fetch records: ${error}`);
  }
}

export async function updateRecord(id: string, data: UpdateRecordData) {
  try {
    const record = await MedicalRecord.findByPk(id);

    if (!record) {
      return { success: false, error: 'Record not found' };
    }

    await record.update(data);

    return { success: true, data: record };
  } catch (error) {
    throw new Error(`Failed to update record: ${error}`);
  }
}

export async function deleteRecord(id: string) {
  try {
    const record = await MedicalRecord.findByPk(id);

    if (!record) {
      return { success: false, error: 'Record not found' };
    }

    // Soft delete
    await record.destroy();

    return { success: true, message: 'Record deleted successfully' };
  } catch (error) {
    throw new Error(`Failed to delete record: ${error}`);
  }
}

export async function updateRecordStatus(
  id: string,
  status: 'pending' | 'processing' | 'coded' | 'validated' | 'archived'
) {
  return updateRecord(id, { status });
}

export default {
  createRecord,
  getRecordById,
  getRecords,
  updateRecord,
  deleteRecord,
  updateRecordStatus,
};
