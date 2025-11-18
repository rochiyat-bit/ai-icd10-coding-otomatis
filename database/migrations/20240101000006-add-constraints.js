'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Add check constraints

    // Users - email format validation at DB level
    await queryInterface.sequelize.query(`
      ALTER TABLE users
      ADD CONSTRAINT users_email_format_check
      CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$');
    `);

    // Coding results - confidence range validation
    await queryInterface.sequelize.query(`
      ALTER TABLE coding_results
      ADD CONSTRAINT coding_results_confidence_range_check
      CHECK (confidence >= 0 AND confidence <= 1);
    `);

    // Medical records - date validation
    await queryInterface.sequelize.query(`
      ALTER TABLE medical_records
      ADD CONSTRAINT medical_records_date_check
      CHECK (date_of_service <= CURRENT_DATE);
    `);

    // ICD codes - code format validation (basic)
    await queryInterface.sequelize.query(`
      ALTER TABLE icd_codes
      ADD CONSTRAINT icd_codes_code_format_check
      CHECK (LENGTH(code) >= 3 AND LENGTH(code) <= 10);
    `);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.sequelize.query('ALTER TABLE users DROP CONSTRAINT IF EXISTS users_email_format_check');
    await queryInterface.sequelize.query('ALTER TABLE coding_results DROP CONSTRAINT IF EXISTS coding_results_confidence_range_check');
    await queryInterface.sequelize.query('ALTER TABLE medical_records DROP CONSTRAINT IF EXISTS medical_records_date_check');
    await queryInterface.sequelize.query('ALTER TABLE icd_codes DROP CONSTRAINT IF EXISTS icd_codes_code_format_check');
  },
};
