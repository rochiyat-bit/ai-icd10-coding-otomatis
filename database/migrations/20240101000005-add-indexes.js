'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Additional composite indexes for better query performance

    // Medical records - common query patterns
    await queryInterface.addIndex('medical_records', ['status', 'created_at'], {
      name: 'medical_records_status_created_idx',
    });

    await queryInterface.addIndex('medical_records', ['user_id', 'status'], {
      name: 'medical_records_user_status_idx',
    });

    // Coding results - common query patterns
    await queryInterface.addIndex('coding_results', ['record_id', 'is_validated'], {
      name: 'coding_results_record_validated_idx',
    });

    await queryInterface.addIndex('coding_results', ['record_id', 'type'], {
      name: 'coding_results_record_type_idx',
    });

    // Full text search indexes for clinical notes
    await queryInterface.sequelize.query(`
      CREATE INDEX medical_records_clinical_notes_gin
      ON medical_records
      USING GIN (to_tsvector('english', clinical_notes));
    `);

    await queryInterface.sequelize.query(`
      CREATE INDEX medical_records_diagnosis_gin
      ON medical_records
      USING GIN (to_tsvector('english', diagnosis));
    `);

    // ICD codes full text search
    await queryInterface.sequelize.query(`
      CREATE INDEX icd_codes_description_gin
      ON icd_codes
      USING GIN (to_tsvector('english', description));
    `);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex('medical_records', 'medical_records_status_created_idx');
    await queryInterface.removeIndex('medical_records', 'medical_records_user_status_idx');
    await queryInterface.removeIndex('coding_results', 'coding_results_record_validated_idx');
    await queryInterface.removeIndex('coding_results', 'coding_results_record_type_idx');

    await queryInterface.sequelize.query('DROP INDEX IF EXISTS medical_records_clinical_notes_gin');
    await queryInterface.sequelize.query('DROP INDEX IF EXISTS medical_records_diagnosis_gin');
    await queryInterface.sequelize.query('DROP INDEX IF EXISTS icd_codes_description_gin');
  },
};
