'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('icd_codes', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      code: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true,
      },
      category: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      long_description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      type: {
        type: Sequelize.ENUM('diagnosis', 'procedure'),
        allowNull: false,
      },
      is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      keywords: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: false,
        defaultValue: [],
      },
      synonyms: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: true,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      version: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: 'ICD-10-2024',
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

    await queryInterface.addIndex('icd_codes', ['code']);
    await queryInterface.addIndex('icd_codes', ['category']);
    await queryInterface.addIndex('icd_codes', ['type']);
    await queryInterface.addIndex('icd_codes', ['is_active']);

    // GIN index for array columns (keywords search)
    await queryInterface.sequelize.query(
      'CREATE INDEX icd_codes_keywords_gin ON icd_codes USING GIN (keywords);'
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('icd_codes');
  },
};
