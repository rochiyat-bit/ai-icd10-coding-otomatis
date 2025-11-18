import { medicalTerms } from '../config/medical-terms';
import { normalizeText, extractSentences, removeStopwords } from '../utils/text-cleaner';

export interface ExtractedDiagnosis {
  term: string;
  context: string;
  confidence: number;
  position: number;
  category: string;
}

export function extractDiagnoses(clinicalNotes: string): ExtractedDiagnosis[] {
  const diagnoses: ExtractedDiagnosis[] = [];
  const normalized = normalizeText(clinicalNotes);
  const sentences = extractSentences(clinicalNotes);

  // Combine all medical terms
  const allTerms = [
    ...medicalTerms.infectious,
    ...medicalTerms.infectious_id,
    ...medicalTerms.chronic,
    ...medicalTerms.chronic_id,
  ];

  sentences.forEach((sentence, index) => {
    const lowerSentence = sentence.toLowerCase();

    // Look for diagnostic keywords
    const diagnosticPhrases = [
      'diagnosis:',
      'diagnosed with',
      'diagnosis of',
      'consistent with',
      'suggestive of',
      'impression:',
      'clinical impression',
      'diagnosed as',
      'diagnosed',
      'suspicion of',
      'suspected',
      'confirmed',
    ];

    const hasDiagnosticPhrase = diagnosticPhrases.some(phrase =>
      lowerSentence.includes(phrase)
    );

    // Check for disease terms
    allTerms.forEach(term => {
      const regex = new RegExp(`\\b${term}\\b`, 'i');
      if (regex.test(lowerSentence)) {
        let confidence = 0.5; // Base confidence

        // Increase confidence if diagnostic phrase is present
        if (hasDiagnosticPhrase) confidence += 0.25;

        // Increase confidence for specific diagnoses (not just symptoms)
        const specificDiseases = [
          'tuberculosis', 'typhoid', 'cholera', 'pneumonia', 'diabetes',
          'hypertension', 'stroke', 'cancer', 'hepatitis', 'malaria',
          'tuberkulosis', 'tifoid', 'kolera',
        ];
        if (specificDiseases.some(disease => term.toLowerCase().includes(disease))) {
          confidence += 0.15;
        }

        // Determine category
        let category = 'unspecified';
        if (medicalTerms.infectious.includes(term) || medicalTerms.infectious_id.includes(term)) {
          category = 'infectious';
        } else if (medicalTerms.chronic.includes(term) || medicalTerms.chronic_id.includes(term)) {
          category = 'chronic';
        }

        diagnoses.push({
          term,
          context: sentence.trim(),
          confidence: Math.min(confidence, 1.0),
          position: index,
          category,
        });
      }
    });
  });

  // Remove duplicates and keep highest confidence
  const uniqueDiagnoses = diagnoses.reduce((acc, curr) => {
    const existing = acc.find(d => d.term.toLowerCase() === curr.term.toLowerCase());
    if (!existing || curr.confidence > existing.confidence) {
      return [...acc.filter(d => d.term.toLowerCase() !== curr.term.toLowerCase()), curr];
    }
    return acc;
  }, [] as ExtractedDiagnosis[]);

  return uniqueDiagnoses.sort((a, b) => b.confidence - a.confidence);
}

export function extractChiefComplaints(text: string): string[] {
  const normalized = normalizeText(text);
  const complaints: string[] = [];

  // Look for chief complaint indicators
  const ccPhrases = [
    'chief complaint:',
    'presenting complaint:',
    'c/o',
    'complains of',
    'presents with',
    'came in for',
    'came in with',
  ];

  const sentences = extractSentences(text);
  sentences.forEach(sentence => {
    const lower = sentence.toLowerCase();
    if (ccPhrases.some(phrase => lower.includes(phrase))) {
      complaints.push(sentence.trim());
    }
  });

  return complaints;
}

export function extractSymptoms(text: string): string[] {
  const symptoms: string[] = [];
  const allSymptoms = [...medicalTerms.symptoms, ...medicalTerms.symptoms_id];

  allSymptoms.forEach(symptom => {
    const regex = new RegExp(`\\b${symptom}\\b`, 'i');
    if (regex.test(text)) {
      symptoms.push(symptom);
    }
  });

  return Array.from(new Set(symptoms));
}

export default {
  extractDiagnoses,
  extractChiefComplaints,
  extractSymptoms,
};
