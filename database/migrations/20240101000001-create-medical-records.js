'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('medical_records', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      patient_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      patient_id: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      mrn: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      date_of_service: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      clinical_notes: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      chief_complaint: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      diagnosis: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      procedures: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      additional_notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('pending', 'processing', 'coded', 'validated', 'archived'),
        allowNull: false,
        defaultValue: 'pending',
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      deleted_at: {
        type: Sequelize.DATE,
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

    await queryInterface.addIndex('medical_records', ['mrn']);
    await queryInterface.addIndex('medical_records', ['patient_id']);
    await queryInterface.addIndex('medical_records', ['status']);
    await queryInterface.addIndex('medical_records', ['user_id']);
    await queryInterface.addIndex('medical_records', ['date_of_service']);
    await queryInterface.addIndex('medical_records', ['deleted_at']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('medical_records');
  },
};
