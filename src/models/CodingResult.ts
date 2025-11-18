import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '@/lib/db/sequelize';

interface CodingResultAttributes {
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
  createdAt: Date;
  updatedAt: Date;
}

interface CodingResultCreationAttributes
  extends Optional<
    CodingResultAttributes,
    | 'id'
    | 'isValidated'
    | 'validatedBy'
    | 'validatedAt'
    | 'notes'
    | 'rejectionReason'
    | 'processingMetadata'
    | 'createdAt'
    | 'updatedAt'
  > {}

class CodingResult
  extends Model<CodingResultAttributes, CodingResultCreationAttributes>
  implements CodingResultAttributes
{
  public id!: string;
  public recordId!: string;
  public icdCodeId!: string;
  public extractedText!: string;
  public confidence!: number;
  public source!: 'nlp_auto' | 'manual' | 'validated' | 'corrected';
  public type!: 'primary' | 'secondary' | 'complication';
  public isValidated!: boolean;
  public validatedBy!: string | null;
  public validatedAt!: Date | null;
  public notes!: string | null;
  public rejectionReason!: string | null;
  public processingMetadata!: object | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

CodingResult.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    recordId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'medical_records',
        key: 'id',
      },
    },
    icdCodeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'icd_codes',
        key: 'id',
      },
    },
    extractedText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    confidence: {
      type: DataTypes.DECIMAL(3, 2),
      allowNull: false,
      validate: {
        min: 0,
        max: 1,
      },
    },
    source: {
      type: DataTypes.ENUM('nlp_auto', 'manual', 'validated', 'corrected'),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('primary', 'secondary', 'complication'),
      allowNull: false,
      defaultValue: 'primary',
    },
    isValidated: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    validatedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    validatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    rejectionReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    processingMetadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'coding_results',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['record_id'] },
      { fields: ['icd_code_id'] },
      { fields: ['confidence'] },
      { fields: ['is_validated'] },
    ],
  }
);

export default CodingResult;
