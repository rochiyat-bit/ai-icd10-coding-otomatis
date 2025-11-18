import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '@/lib/db/sequelize';

interface ICDCodeAttributes {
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
  createdAt: Date;
  updatedAt: Date;
}

interface ICDCodeCreationAttributes
  extends Optional<
    ICDCodeAttributes,
    'id' | 'longDescription' | 'isActive' | 'synonyms' | 'notes' | 'version' | 'createdAt' | 'updatedAt'
  > {}

class ICDCode extends Model<ICDCodeAttributes, ICDCodeCreationAttributes> implements ICDCodeAttributes {
  public id!: string;
  public code!: string;
  public category!: string;
  public description!: string;
  public longDescription!: string | null;
  public type!: 'diagnosis' | 'procedure';
  public isActive!: boolean;
  public keywords!: string[];
  public synonyms!: string[] | null;
  public notes!: string | null;
  public version!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ICDCode.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    category: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    longDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('diagnosis', 'procedure'),
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    keywords: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    synonyms: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    version: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'ICD-10-2024',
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
    tableName: 'icd_codes',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['code'] },
      { fields: ['category'] },
      { fields: ['type'] },
      { fields: ['is_active'] },
    ],
  }
);

export default ICDCode;
