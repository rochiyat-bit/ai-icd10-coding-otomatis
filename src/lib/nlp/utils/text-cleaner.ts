import { expandAbbreviation } from '../config/abbreviations';

export function cleanText(text: string): string {
  // Remove extra whitespace
  let cleaned = text.replace(/\s+/g, ' ').trim();

  // Normalize line breaks
  cleaned = cleaned.replace(/\n+/g, ' ');

  // Remove special characters but keep medical punctuation
  // Keep: periods, commas, hyphens, parentheses, forward slashes
  cleaned = cleaned.replace(/[^\w\s.,\-/()\/:]/gi, '');

  return cleaned;
}

export function normalizeText(text: string, language: 'en' | 'id' = 'en'): string {
  // Convert to lowercase
  let normalized = text.toLowerCase();

  // Expand abbreviations
  normalized = expandAbbreviation(normalized, language);

  // Clean text
  normalized = cleanText(normalized);

  return normalized;
}

export function extractSentences(text: string): string[] {
  // Split by sentence endings
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  return sentences.map(s => s.trim());
}

export function extractPhrases(text: string): string[] {
  // Split by commas and semicolons
  const phrases = text.split(/[,;]+/).filter(p => p.trim().length > 0);
  return phrases.map(p => p.trim());
}

export function removeStopwords(text: string): string {
  const medicalStopwords = [
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'up', 'about', 'into', 'through', 'during',
    'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had',
    'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might',
    'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'dengan', 'untuk', 'pada',
    'adalah', 'itu', 'ini', 'ada', 'sudah', 'telah', 'akan', 'sedang',
  ];

  const words = text.split(/\s+/);
  const filtered = words.filter(word => {
    const cleanWord = word.replace(/[.,;:!?]/g, '').toLowerCase();
    return !medicalStopwords.includes(cleanWord) && cleanWord.length > 2;
  });

  return filtered.join(' ');
}

export function extractNumbers(text: string): { value: number; unit: string; context: string }[] {
  // Extract medical measurements (temperature, blood pressure, etc.)
  const measurements = [];

  // Temperature: 38.5°C, 101.3°F
  const tempRegex = /(\d+\.?\d*)\s*[°]?([CF])/gi;
  let match;
  while ((match = tempRegex.exec(text)) !== null) {
    measurements.push({
      value: parseFloat(match[1]),
      unit: match[2].toUpperCase(),
      context: 'temperature',
    });
  }

  // Blood pressure: 120/80, 140/90 mmHg
  const bpRegex = /(\d{2,3})\/(\d{2,3})\s*(mmHg)?/gi;
  while ((match = bpRegex.exec(text)) !== null) {
    measurements.push({
      value: parseInt(match[1]),
      unit: 'mmHg systolic',
      context: 'blood_pressure',
    });
    measurements.push({
      value: parseInt(match[2]),
      unit: 'mmHg diastolic',
      context: 'blood_pressure',
    });
  }

  // Lab values: WBC 15,000, glucose 245 mg/dL
  const labRegex = /(\d+,?\d*)\s*(mg\/dL|mmol\/L|cells\/µL)?/gi;
  while ((match = labRegex.exec(text)) !== null) {
    const value = parseFloat(match[1].replace(',', ''));
    if (!isNaN(value)) {
      measurements.push({
        value,
        unit: match[2] || '',
        context: 'lab_value',
      });
    }
  }

  return measurements;
}

export function highlightTerms(text: string, terms: string[]): { text: string; matches: string[] } {
  const matches: string[] = [];
  let highlightedText = text;

  terms.forEach(term => {
    const regex = new RegExp(`\\b${term}\\b`, 'gi');
    const termMatches = text.match(regex);
    if (termMatches) {
      matches.push(...termMatches);
      highlightedText = highlightedText.replace(regex, `**${term}**`);
    }
  });

  return { text: highlightedText, matches: Array.from(new Set(matches)) };
}

export default {
  cleanText,
  normalizeText,
  extractSentences,
  extractPhrases,
  removeStopwords,
  extractNumbers,
  highlightTerms,
};
