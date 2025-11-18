import { CodingResult, MedicalRecord, ICDCode, User } from '@/models';
import { processRecord } from '../nlp/processor';
import { updateRecordStatus } from './record.service';

export interface AnalyzeRequest {
  recordId: string;
}

export interface ValidationRequest {
  recordId: string;
  results: {
    icdCodeId: string;
    isAccepted: boolean;
    type?: 'primary' | 'secondary' | 'complication';
    notes?: string;
    rejectionReason?: string;
  }[];
  validatedBy: string;
}

export async function analyzeRecord(recordId: string) {
  try {
    // Get the medical record
    const record = await MedicalRecord.findByPk(recordId);

    if (!record) {
      return { success: false, error: 'Record not found' };
    }

    // Update status to processing
    await updateRecordStatus(recordId, 'processing');

    // Process with NLP engine
    const { results, metadata } = await processRecord(record.clinicalNotes);

    // Convert NLP results to database format
    const codingResults = [];

    for (const result of results) {
      // Find the ICD code
      const icdCode = await ICDCode.findOne({
        where: { code: result.icdCode },
      });

      if (icdCode) {
        codingResults.push({
          icdCodeId: icdCode.id,
          code: result.icdCode,
          description: result.description,
          extractedText: result.extractedText,
          confidence: result.confidence,
          type: result.type,
          keywords: result.keywords,
          reasoning: result.reasoning,
        });
      }
    }

    // Update status to coded
    await updateRecordStatus(recordId, 'coded');

    return {
      success: true,
      data: {
        recordId,
        results: codingResults,
        processingTime: metadata.processingTime,
        metadata: {
          nlpVersion: metadata.nlpVersion,
          totalEntitiesExtracted: metadata.totalEntitiesExtracted,
          confidenceThreshold: metadata.confidenceThreshold,
        },
      },
    };
  } catch (error) {
    // Revert status on error
    await updateRecordStatus(recordId, 'pending');
    throw new Error(`Failed to analyze record: ${error}`);
  }
}

export async function validateCodingResults(validationData: ValidationRequest) {
  try {
    const { recordId, results, validatedBy } = validationData;

    const record = await MedicalRecord.findByPk(recordId);

    if (!record) {
      return { success: false, error: 'Record not found' };
    }

    let acceptedCount = 0;
    let rejectedCount = 0;

    // Process each validation
    for (const result of results) {
      if (result.isAccepted) {
        // Create validated coding result
        await CodingResult.create({
          recordId,
          icdCodeId: result.icdCodeId,
          extractedText: '',
          confidence: 1.0, // Validated items have 100% confidence
          source: 'validated',
          type: result.type || 'primary',
          isValidated: true,
          validatedBy,
          validatedAt: new Date(),
          notes: result.notes,
        });
        acceptedCount++;
      } else {
        // Log rejection (optional: could save rejected suggestions)
        rejectedCount++;
      }
    }

    // Update record status
    await updateRecordStatus(recordId, 'validated');

    return {
      success: true,
      data: {
        accepted: acceptedCount,
        rejected: rejectedCount,
        recordStatus: 'validated',
      },
    };
  } catch (error) {
    throw new Error(`Failed to validate coding results: ${error}`);
  }
}

export async function getCodingResultsByRecord(recordId: string) {
  try {
    const results = await CodingResult.findAll({
      where: { recordId },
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
      order: [
        ['isValidated', 'DESC'],
        ['confidence', 'DESC'],
      ],
    });

    return { success: true, data: results };
  } catch (error) {
    throw new Error(`Failed to fetch coding results: ${error}`);
  }
}

export async function batchAnalyzeRecords(recordIds: string[]) {
  try {
    const results = [];

    for (const recordId of recordIds) {
      try {
        const result = await analyzeRecord(recordId);
        results.push({
          recordId,
          ...result,
        });
      } catch (error) {
        results.push({
          recordId,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    return {
      success: true,
      data: {
        total: recordIds.length,
        successful: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length,
        results,
      },
    };
  } catch (error) {
    throw new Error(`Batch analysis failed: ${error}`);
  }
}

export default {
  analyzeRecord,
  validateCodingResults,
  getCodingResultsByRecord,
  batchAnalyzeRecords,
};
