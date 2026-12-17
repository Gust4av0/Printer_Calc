
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  process.env.CUSTOMER_DB_NAME || 'customer_db',
  process.env.DB_USER || 'admin',
  process.env.DB_PASSWORD || 'admin123',
  {
    host: process.env.DB_HOST || 'mysql',
    port: Number(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 10,
      min: 0,
      idle: 60000,
    },
    dialectOptions: {
      allowPublicKeyRetrieval: true,
    },
  }
);
