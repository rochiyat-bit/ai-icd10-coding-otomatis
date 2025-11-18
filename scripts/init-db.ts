import { testConnection } from '../src/lib/db/connection';
import sequelize from '../src/lib/db/sequelize';
import { execSync } from 'child_process';

async function initializeDatabase() {
  console.log('🚀 Initializing database...\n');

  try {
    // Test connection
    console.log('1. Testing database connection...');
    const connected = await testConnection();

    if (!connected) {
      console.error('❌ Failed to connect to database');
      console.log('\nPlease check your database configuration in .env file:');
      console.log('- DB_HOST');
      console.log('- DB_PORT');
      console.log('- DB_NAME');
      console.log('- DB_USER');
      console.log('- DB_PASSWORD');
      process.exit(1);
    }

    // Run migrations
    console.log('\n2. Running database migrations...');
    execSync('npx sequelize-cli db:migrate', { stdio: 'inherit' });

    // Run seeders
    console.log('\n3. Seeding database with initial data...');
    execSync('npx sequelize-cli db:seed:all', { stdio: 'inherit' });

    console.log('\n✅ Database initialized successfully!');
    console.log('\nDefault users created:');
    console.log('- Admin: admin@hospital.com / Admin123!');
    console.log('- Coder: coder@hospital.com / Admin123!');
    console.log('- Viewer: viewer@hospital.com / Admin123!');
    console.log('\n⚠️  Please change these passwords in production!\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database initialization failed:', error);
    process.exit(1);
  }
}

initializeDatabase();
