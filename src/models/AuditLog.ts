import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '@/lib/db/sequelize';

interface AuditLogAttributes {
  id: string;
  userId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  changes: object | null;
  ipAddress: string | null;
  userAgent: string | null;
  metadata: object | null;
  createdAt: Date;
}

interface AuditLogCreationAttributes
  extends Optional<
    AuditLogAttributes,
    'id' | 'userId' | 'changes' | 'ipAddress' | 'userAgent' | 'metadata' | 'createdAt'
  > {}

class AuditLog extends Model<AuditLogAttributes, AuditLogCreationAttributes> implements AuditLogAttributes {
  public id!: string;
  public userId!: string | null;
  public action!: string;
  public entityType!: string;
  public entityId!: string;
  public changes!: object | null;
  public ipAddress!: string | null;
  public userAgent!: string | null;
  public metadata!: object | null;
  public readonly createdAt!: Date;
}

AuditLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    action: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    entityType: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    changes: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'audit_logs',
    timestamps: false,
    updatedAt: false,
    underscored: true,
    indexes: [
      { fields: ['user_id'] },
      { fields: ['entity_type', 'entity_id'] },
      { fields: ['created_at'] },
    ],
  }
);

export default AuditLog;
