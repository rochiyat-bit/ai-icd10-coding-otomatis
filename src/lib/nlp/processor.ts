import { extractDiagnoses, extractChiefComplaints, extractSymptoms } from './extractors/diagnosis';
import { mapToICDCodes, determineCodeType, ICDMatch } from './mappers/icd-mapper';
import { cleanText, extractNumbers } from './utils/text-cleaner';

export interface NLPResult {
  icdCode: string;
  description: string;
  extractedText: string;
  confidence: number;
  type: 'primary' | 'secondary' | 'complication';
  keywords: string[];
  matchType: string;
  reasoning: string;
}

export interface ProcessingMetadata {
  nlpVersion: string;
  totalEntitiesExtracted: number;
  confidenceThreshold: number;
  processingTime: number;
  extractedDiagnoses: number;
  extractedSymptoms: number;
  chiefComplaints: string[];
  measurements: any[];
}

export async function processRecord(clinicalNotes: string): Promise<{
  results: NLPResult[];
  metadata: ProcessingMetadata;
}> {
  const startTime = Date.now();

  // Step 1: Clean and prepare text
  const cleanedText = cleanText(clinicalNotes);

  // Step 2: Extract medical entities
  const extractedDiagnoses = extractDiagnoses(cleanedText);
  const chiefComplaints = extractChiefComplaints(cleanedText);
  const symptoms = extractSymptoms(cleanedText);
  const measurements = extractNumbers(cleanedText);

  // Step 3: Map to ICD codes
  const icdMatches = await mapToICDCodes(extractedDiagnoses);

  // Step 4: Format results
  const results: NLPResult[] = icdMatches.map(match => {
    const codeType = determineCodeType(match.icdCode, match.extractedText);

    return {
      icdCode: match.icdCode.code,
      description: match.icdCode.description,
      extractedText: match.extractedText,
      confidence: match.confidence,
      type: codeType,
      keywords: match.icdCode.keywords,
      matchType: match.matchType,
      reasoning: generateReasoning(match),
    };
  });

  // Step 5: Prepare metadata
  const processingTime = Date.now() - startTime;
  const metadata: ProcessingMetadata = {
    nlpVersion: '1.0.0',
    totalEntitiesExtracted: extractedDiagnoses.length + symptoms.length,
    confidenceThreshold: 0.5,
    processingTime,
    extractedDiagnoses: extractedDiagnoses.length,
    extractedSymptoms: symptoms.length,
    chiefComplaints,
    measurements,
  };

  return { results, metadata };
}

function generateReasoning(match: ICDMatch): string {
  const reasons = [];

  if (match.matchType === 'exact') {
    reasons.push('Exact match found in ICD code description');
  } else if (match.matchType === 'keyword') {
    reasons.push('Strong keyword match with ICD code');
  } else if (match.matchType === 'synonym') {
    reasons.push('Matched via medical synonyms');
  } else if (match.matchType === 'fuzzy') {
    reasons.push('Partial match based on term similarity');
  }

  if (match.confidence >= 0.9) {
    reasons.push('High confidence based on clinical context');
  } else if (match.confidence >= 0.7) {
    reasons.push('Moderate confidence, review recommended');
  } else {
    reasons.push('Lower confidence, manual verification required');
  }

  return reasons.join('. ');
}

export async function batchProcessRecords(records: { id: string; clinicalNotes: string }[]) {
  const results = [];

  for (const record of records) {
    try {
      const result = await processRecord(record.clinicalNotes);
      results.push({
        recordId: record.id,
        ...result,
        error: null,
      });
    } catch (error) {
      results.push({
        recordId: record.id,
        results: [],
        metadata: null,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  return results;
}

export default {
  processRecord,
  batchProcessRecords,
};
