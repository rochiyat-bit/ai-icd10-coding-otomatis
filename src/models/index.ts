import User from './User';
import MedicalRecord from './MedicalRecord';
import ICDCode from './ICDCode';
import CodingResult from './CodingResult';
import AuditLog from './AuditLog';

// User associations
User.hasMany(MedicalRecord, { foreignKey: 'userId', as: 'medicalRecords' });
User.hasMany(CodingResult, { foreignKey: 'validatedBy', as: 'validatedResults' });
User.hasMany(AuditLog, { foreignKey: 'userId', as: 'auditLogs' });

// MedicalRecord associations
MedicalRecord.belongsTo(User, { foreignKey: 'userId', as: 'creator' });
MedicalRecord.hasMany(CodingResult, { foreignKey: 'recordId', as: 'codingResults' });

// CodingResult associations
CodingResult.belongsTo(MedicalRecord, { foreignKey: 'recordId', as: 'record' });
CodingResult.belongsTo(ICDCode, { foreignKey: 'icdCodeId', as: 'icdCode' });
CodingResult.belongsTo(User, { foreignKey: 'validatedBy', as: 'validator' });

// ICDCode associations
ICDCode.hasMany(CodingResult, { foreignKey: 'icdCodeId', as: 'codingResults' });

// AuditLog associations
AuditLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export { User, MedicalRecord, ICDCode, CodingResult, AuditLog };

export default {
  User,
  MedicalRecord,
  ICDCode,
  CodingResult,
  AuditLog,
};
