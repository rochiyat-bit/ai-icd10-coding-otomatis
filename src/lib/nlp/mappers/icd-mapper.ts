import { ICDCode } from '@/models/ICDCode';
import { ExtractedDiagnosis } from '../extractors/diagnosis';
import { Op } from 'sequelize';

export interface ICDMatch {
  icdCode: ICDCode;
  extractedText: string;
  confidence: number;
  matchType: 'exact' | 'keyword' | 'fuzzy' | 'synonym';
  matchScore: number;
}

export async function mapToICDCodes(
  extractedDiagnoses: ExtractedDiagnosis[]
): Promise<ICDMatch[]> {
  const matches: ICDMatch[] = [];

  for (const diagnosis of extractedDiagnoses) {
    const icdMatches = await findICDMatches(diagnosis);
    matches.push(...icdMatches);
  }

  // Sort by confidence and remove low-confidence matches
  return matches
    .filter(m => m.confidence >= 0.5)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 10); // Return top 10 matches
}

async function findICDMatches(diagnosis: ExtractedDiagnosis): Promise<ICDMatch[]> {
  const matches: ICDMatch[] = [];
  const searchTerm = diagnosis.term.toLowerCase();

  // 1. Exact match in description
  const exactMatches = await ICDCode.findAll({
    where: {
      isActive: true,
      [Op.or]: [
        { description: { [Op.iLike]: `%${searchTerm}%` } },
        { longDescription: { [Op.iLike]: `%${searchTerm}%` } },
      ],
    },
    limit: 5,
  });

  exactMatches.forEach(icdCode => {
    matches.push({
      icdCode,
      extractedText: diagnosis.context,
      confidence: calculateConfidence(diagnosis.confidence, 0.95, 'exact'),
      matchType: 'exact',
      matchScore: 0.95,
    });
  });

  // 2. Keyword match
  const keywordMatches = await ICDCode.findAll({
    where: {
      isActive: true,
      keywords: { [Op.contains]: [searchTerm] },
    },
    limit: 5,
  });

  keywordMatches.forEach(icdCode => {
    if (!matches.find(m => m.icdCode.id === icdCode.id)) {
      matches.push({
        icdCode,
        extractedText: diagnosis.context,
        confidence: calculateConfidence(diagnosis.confidence, 0.85, 'keyword'),
        matchType: 'keyword',
        matchScore: 0.85,
      });
    }
  });

  // 3. Synonym match
  const synonymMatches = await ICDCode.findAll({
    where: {
      isActive: true,
      synonyms: { [Op.contains]: [searchTerm] },
    },
    limit: 5,
  });

  synonymMatches.forEach(icdCode => {
    if (!matches.find(m => m.icdCode.id === icdCode.id)) {
      matches.push({
        icdCode,
        extractedText: diagnosis.context,
        confidence: calculateConfidence(diagnosis.confidence, 0.80, 'synonym'),
        matchType: 'synonym',
        matchScore: 0.80,
      });
    }
  });

  // 4. Fuzzy match using LIKE
  if (matches.length < 3) {
    const words = searchTerm.split(/\s+/);
    const fuzzyMatches = await ICDCode.findAll({
      where: {
        isActive: true,
        [Op.or]: words.map(word => ({
          [Op.or]: [
            { description: { [Op.iLike]: `%${word}%` } },
            { keywords: { [Op.contains]: [word] } },
          ],
        })),
      },
      limit: 5,
    });

    fuzzyMatches.forEach(icdCode => {
      if (!matches.find(m => m.icdCode.id === icdCode.id)) {
        const fuzzyScore = calculateFuzzyScore(searchTerm, icdCode.description.toLowerCase());
        matches.push({
          icdCode,
          extractedText: diagnosis.context,
          confidence: calculateConfidence(diagnosis.confidence, fuzzyScore, 'fuzzy'),
          matchType: 'fuzzy',
          matchScore: fuzzyScore,
        });
      }
    });
  }

  return matches;
}

function calculateConfidence(
  extractionConfidence: number,
  matchScore: number,
  matchType: string
): number {
  // Weight factors
  const weights = {
    exact: 1.0,
    keyword: 0.9,
    synonym: 0.85,
    fuzzy: 0.7,
  };

  const weight = weights[matchType as keyof typeof weights] || 0.5;
  const confidence = (extractionConfidence + matchScore * weight) / 2;

  return Math.min(Math.max(confidence, 0), 1);
}

function calculateFuzzyScore(term1: string, term2: string): number {
  // Simple word overlap score
  const words1 = new Set(term1.split(/\s+/));
  const words2 = new Set(term2.split(/\s+/));

  const intersection = new Set([...words1].filter(x => words2.has(x)));
  const union = new Set([...words1, ...words2]);

  return intersection.size / union.size;
}

export function determineCodeType(
  icdCode: ICDCode,
  extractedText: string
): 'primary' | 'secondary' | 'complication' {
  const lowerText = extractedText.toLowerCase();

  // Check for complication indicators
  const complicationTerms = [
    'complication',
    'complicated by',
    'resulting in',
    'secondary to',
    'with',
    'komplikasi',
  ];

  if (complicationTerms.some(term => lowerText.includes(term))) {
    return 'complication';
  }

  // Check for primary diagnosis indicators
  const primaryTerms = [
    'primary diagnosis',
    'main diagnosis',
    'principal diagnosis',
    'diagnosed with',
    'diagnosis:',
  ];

  if (primaryTerms.some(term => lowerText.includes(term))) {
    return 'primary';
  }

  // Default to secondary if unclear
  return 'secondary';
}

export default {
  mapToICDCodes,
  determineCodeType,
};
