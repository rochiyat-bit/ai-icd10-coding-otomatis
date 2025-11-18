'use strict';
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('Admin123!', 10);

    await queryInterface.bulkInsert(
      'users',
      [
        {
          id: uuidv4(),
          email: 'admin@hospital.com',
          name: 'Admin User',
          password: hashedPassword,
          role: 'admin',
          is_active: true,
          last_login_at: null,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: uuidv4(),
          email: 'coder@hospital.com',
          name: 'Medical Coder',
          password: hashedPassword,
          role: 'coder',
          is_active: true,
          last_login_at: null,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: uuidv4(),
          email: 'viewer@hospital.com',
          name: 'Viewer User',
          password: hashedPassword,
          role: 'viewer',
          is_active: true,
          last_login_at: null,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  },
};
