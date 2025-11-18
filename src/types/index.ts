export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any[];
  };
  message?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'coder' | 'viewer';
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface MedicalRecord {
  id: string;
  patientName: string;
  patientId: string;
  mrn: string;
  dateOfService: Date;
  clinicalNotes: string;
  chiefComplaint: string;
  diagnosis: string | null;
  procedures: string | null;
  additionalNotes: string | null;
  status: 'pending' | 'processing' | 'coded' | 'validated' | 'archived';
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICDCodeType {
  id: string;
  code: string;
  category: string;
  description: string;
  longDescription: string | null;
  type: 'diagnosis' | 'procedure';
  isActive: boolean;
  keywords: string[];
  synonyms: string[] | null;
  notes: string | null;
  version: string;
}

export interface CodingResultType {
  id: string;
  recordId: string;
  icdCodeId: string;
  extractedText: string;
  confidence: number;
  source: 'nlp_auto' | 'manual' | 'validated' | 'corrected';
  type: 'primary' | 'secondary' | 'complication';
  isValidated: boolean;
  validatedBy: string | null;
  validatedAt: Date | null;
  notes: string | null;
  rejectionReason: string | null;
  processingMetadata: object | null;
}
