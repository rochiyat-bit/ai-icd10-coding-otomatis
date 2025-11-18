import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '@/lib/db/sequelize';

interface MedicalRecordAttributes {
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
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

interface MedicalRecordCreationAttributes
  extends Optional<
    MedicalRecordAttributes,
    'id' | 'diagnosis' | 'procedures' | 'additionalNotes' | 'status' | 'deletedAt' | 'createdAt' | 'updatedAt'
  > {}

class MedicalRecord
  extends Model<MedicalRecordAttributes, MedicalRecordCreationAttributes>
  implements MedicalRecordAttributes
{
  public id!: string;
  public patientName!: string;
  public patientId!: string;
  public mrn!: string;
  public dateOfService!: Date;
  public clinicalNotes!: string;
  public chiefComplaint!: string;
  public diagnosis!: string | null;
  public procedures!: string | null;
  public additionalNotes!: string | null;
  public status!: 'pending' | 'processing' | 'coded' | 'validated' | 'archived';
  public userId!: string;
  public deletedAt!: Date | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

MedicalRecord.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    patientName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    patientId: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    mrn: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    dateOfService: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    clinicalNotes: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    chiefComplaint: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    diagnosis: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    procedures: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    additionalNotes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'coded', 'validated', 'archived'),
      allowNull: false,
      defaultValue: 'pending',
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    deletedAt: {
      type: DataTypes.DATE,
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
    tableName: 'medical_records',
    timestamps: true,
    paranoid: true,
    underscored: true,
  }
);

export default MedicalRecord;
