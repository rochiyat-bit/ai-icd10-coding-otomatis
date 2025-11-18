'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('coding_results', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      record_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'medical_records',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      icd_code_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'icd_codes',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      extracted_text: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      confidence: {
        type: Sequelize.DECIMAL(3, 2),
        allowNull: false,
      },
      source: {
        type: Sequelize.ENUM('nlp_auto', 'manual', 'validated', 'corrected'),
        allowNull: false,
      },
      type: {
        type: Sequelize.ENUM('primary', 'secondary', 'complication'),
        allowNull: false,
        defaultValue: 'primary',
      },
      is_validated: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      validated_by: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      validated_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      rejection_reason: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      processing_metadata: {
        type: Sequelize.JSONB,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });

    await queryInterface.addIndex('coding_results', ['record_id']);
    await queryInterface.addIndex('coding_results', ['icd_code_id']);
    await queryInterface.addIndex('coding_results', ['confidence']);
    await queryInterface.addIndex('coding_results', ['is_validated']);
    await queryInterface.addIndex('coding_results', ['source']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('coding_results');
  },
};
