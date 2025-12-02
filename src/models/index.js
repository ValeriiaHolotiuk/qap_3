const { Sequelize } = require('sequelize');
require('dotenv').config();


const isRds =
  process.env.DB_HOST && process.env.DB_HOST.includes('rds.amazonaws.com');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
    dialectOptions: isRds
      ? {
          ssl: {
            require: true,
            rejectUnauthorized: false, 
          },
        }
      : {},
  }
);

module.exports = sequelize;
