import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const dialect = process.env.DB_DIALECT || 'sqlite';
const storage = process.env.DB_STORAGE || 'database.sqlite';

export const sequelize = dialect === 'sqlite'
  ? new Sequelize({
      dialect: 'sqlite',
      storage: path.resolve(process.cwd(), storage),
      logging: false, // Set to console.log if you need to debug SQL queries
    })
  : new Sequelize(process.env.DB_URI, {
      dialect,
      logging: false,
    });

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(`✅ SQL Database (${dialect}) connected successfully`);
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    throw error;
  }
};
