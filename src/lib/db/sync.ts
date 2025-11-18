import sequelize from './sequelize';

export async function syncDatabase(options: { force?: boolean; alter?: boolean } = {}) {
  try {
    await sequelize.sync(options);
    console.log('✅ Database synchronized successfully.');
    return true;
  } catch (error) {
    console.error('❌ Error synchronizing database:', error);
    throw error;
  }
}

export async function dropAllTables() {
  try {
    await sequelize.drop();
    console.log('✅ All tables dropped successfully.');
    return true;
  } catch (error) {
    console.error('❌ Error dropping tables:', error);
    throw error;
  }
}

export default { syncDatabase, dropAllTables };
