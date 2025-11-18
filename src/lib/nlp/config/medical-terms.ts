// Medical terminology dictionary for NLP processing
export const medicalTerms = {
  // Infectious diseases - English
  infectious: [
    'cholera', 'typhoid', 'salmonella', 'shigella', 'dysentery', 'diarrhea', 'gastroenteritis',
    'tuberculosis', 'tb', 'tbc', 'pneumonia', 'meningitis', 'sepsis', 'septicemia',
    'malaria', 'dengue', 'hepatitis', 'hiv', 'aids', 'infection',
  ],
  // Infectious diseases - Indonesian
  infectious_id: [
    'kolera', 'tifoid', 'disentri', 'diare', 'tuberkulosis', 'radang paru', 'radang selaput otak',
    'sepsis', 'infeksi darah', 'demam berdarah', 'malaria',
  ],
  // Chronic diseases
  chronic: [
    'diabetes', 'hypertension', 'heart failure', 'stroke', 'asthma', 'copd', 'cancer',
    'cirrhosis', 'kidney disease', 'renal failure', 'chronic',
  ],
  chronic_id: [
    'diabetes', 'hipertensi', 'gagal jantung', 'stroke', 'asma', 'kanker', 'sirosis',
    'gagal ginjal', 'kronik',
  ],
  // Symptoms
  symptoms: [
    'fever', 'cough', 'dyspnea', 'chest pain', 'abdominal pain', 'headache', 'vomiting',
    'nausea', 'diarrhea', 'constipation', 'bleeding', 'weakness', 'fatigue', 'weight loss',
    'night sweats', 'pain', 'swelling', 'rash',
  ],
  symptoms_id: [
    'demam', 'batuk', 'sesak napas', 'nyeri dada', 'nyeri perut', 'sakit kepala', 'muntah',
    'mual', 'diare', 'sembelit', 'perdarahan', 'lemas', 'lelah', 'penurunan berat badan',
    'keringat malam', 'nyeri', 'bengkak', 'ruam',
  ],
  // Body parts
  bodyParts: [
    'lung', 'heart', 'liver', 'kidney', 'brain', 'stomach', 'intestine', 'colon',
    'breast', 'prostate', 'uterus', 'ovary', 'bladder', 'bone', 'joint', 'skin',
    'throat', 'esophagus', 'pancreas', 'gallbladder', 'spleen',
  ],
  bodyParts_id: [
    'paru', 'jantung', 'hati', 'ginjal', 'otak', 'lambung', 'usus',
    'payudara', 'prostat', 'rahim', 'kandung kemih', 'tulang', 'sendi', 'kulit',
    'tenggorokan', 'pankreas', 'empedu', 'limpa',
  ],
  // Medical procedures
  procedures: [
    'surgery', 'biopsy', 'x-ray', 'ct scan', 'mri', 'ultrasound', 'endoscopy',
    'blood test', 'culture', 'ecg', 'ekg',
  ],
  procedures_id: [
    'operasi', 'biopsi', 'rontgen', 'usg', 'tes darah', 'kultur',
  ],
  // Severity modifiers
  severity: [
    'acute', 'chronic', 'severe', 'mild', 'moderate', 'complicated', 'uncomplicated',
    'primary', 'secondary', 'recurrent', 'persistent',
  ],
  severity_id: [
    'akut', 'kronik', 'berat', 'ringan', 'sedang', 'komplikasi', 'primer', 'sekunder',
    'berulang', 'persisten',
  ],
};

export const diseaseCategories = {
  infectious: ['A00', 'A01', 'A02', 'A03', 'A04', 'A05', 'A06', 'A08', 'A09', 'A15', 'A16', 'A17', 'A18', 'B15', 'B16', 'B17', 'B18', 'B19', 'B20', 'B24', 'B50', 'B54'],
  neoplasm: ['C00', 'C15', 'C16', 'C18', 'C20', 'C22', 'C25', 'C32', 'C34', 'C43', 'C44', 'C50', 'C53', 'C54', 'C56', 'C61', 'C62', 'C64', 'C67', 'C71', 'C73', 'C81', 'C85', 'C91', 'C92', 'D05', 'D12', 'D25'],
  endocrine: ['E03', 'E05', 'E10', 'E11', 'E66', 'E78'],
  circulatory: ['I10', 'I21', 'I25', 'I48', 'I50', 'I63', 'I64'],
  respiratory: ['J00', 'J02', 'J03', 'J06', 'J18', 'J20', 'J44', 'J45'],
  digestive: ['K21', 'K25', 'K29', 'K58', 'K80'],
  musculoskeletal: ['M10', 'M15', 'M17', 'M54'],
  genitourinary: ['N18', 'N39'],
  pregnancy: ['O14', 'O80'],
  injury: ['S06', 'S72', 'T14'],
};

export default medicalTerms;
