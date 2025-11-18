// Medical abbreviations dictionary
export const medicalAbbreviations: { [key: string]: string } = {
  // Diseases
  'tb': 'tuberculosis',
  'tbc': 'tuberculosis',
  'dm': 'diabetes mellitus',
  'htn': 'hypertension',
  'cad': 'coronary artery disease',
  'mi': 'myocardial infarction',
  'ami': 'acute myocardial infarction',
  'chf': 'congestive heart failure',
  'copd': 'chronic obstructive pulmonary disease',
  'cva': 'cerebrovascular accident',
  'uti': 'urinary tract infection',
  'ckd': 'chronic kidney disease',
  'gerd': 'gastroesophageal reflux disease',
  'ibs': 'irritable bowel syndrome',
  'uri': 'upper respiratory infection',
  'lrti': 'lower respiratory tract infection',
  'ge': 'gastroenteritis',
  'afib': 'atrial fibrillation',
  'hiv': 'human immunodeficiency virus',
  'aids': 'acquired immunodeficiency syndrome',

  // Symptoms
  'sob': 'shortness of breath',
  'cp': 'chest pain',
  'n/v': 'nausea and vomiting',
  'ha': 'headache',
  'loc': 'loss of consciousness',
  'doe': 'dyspnea on exertion',

  // Procedures
  'cxr': 'chest x-ray',
  'ct': 'computed tomography',
  'mri': 'magnetic resonance imaging',
  'ecg': 'electrocardiogram',
  'ekg': 'electrocardiogram',
  'cbc': 'complete blood count',
  'bmp': 'basic metabolic panel',
  'lft': 'liver function test',
  'rft': 'renal function test',

  // Lab values
  'wbc': 'white blood cell',
  'rbc': 'red blood cell',
  'hgb': 'hemoglobin',
  'hct': 'hematocrit',
  'plt': 'platelet',
  'bun': 'blood urea nitrogen',
  'cr': 'creatinine',
  'bg': 'blood glucose',
  'hba1c': 'hemoglobin a1c',

  // Body parts
  'gi': 'gastrointestinal',
  'gu': 'genitourinary',
  'cns': 'central nervous system',
  'cvs': 'cardiovascular system',
  'resp': 'respiratory',

  // Modifiers
  'c/o': 'complains of',
  'h/o': 'history of',
  'nos': 'not otherwise specified',
  'nkda': 'no known drug allergies',
  'nkfa': 'no known food allergies',
  'pnd': 'paroxysmal nocturnal dyspnea',
  'doe': 'dyspnea on exertion',
};

// Indonesian medical abbreviations
export const medicalAbbreviationsID: { [key: string]: string } = {
  'tb': 'tuberkulosis',
  'tbc': 'tuberkulosis',
  'dm': 'diabetes melitus',
  'isk': 'infeksi saluran kemih',
  'ispa': 'infeksi saluran pernapasan atas',
  'ppok': 'penyakit paru obstruktif kronik',
  'pjk': 'penyakit jantung koroner',
  'ggk': 'gagal ginjal kronik',
};

export function expandAbbreviation(text: string, language: 'en' | 'id' = 'en'): string {
  const abbrevDict = language === 'id' ? medicalAbbreviationsID : medicalAbbreviations;
  const words = text.toLowerCase().split(/\s+/);

  const expandedWords = words.map(word => {
    // Remove punctuation for matching
    const cleanWord = word.replace(/[.,;:!?]/g, '');
    return abbrevDict[cleanWord] || word;
  });

  return expandedWords.join(' ');
}

export default { medicalAbbreviations, medicalAbbreviationsID, expandAbbreviation };
