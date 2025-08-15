import { Sequelize } from "sequelize";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

export const ensureDatabaseExists = async () => {
  try {
    const connection = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT || 3306,
      user: DB_USER,
      password: DB_PASSWORD,
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
    await connection.end();
    console.log(`✅ [GLOBAL] Database "${DB_NAME}" ensured`);
  } catch (error) {
    console.error("❌ Error creating global DB:", error.message);
    throw error;
  }
};

export const connectDatabase = async () => {
  await ensureDatabaseExists();

  const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: DB_PORT || 3306,
    dialect: "mysql",
    logging: false,
    define: {
      timestamps: true,
      underscored: true,
    },
  });

  try {
    await sequelize.authenticate();
    console.log("✅ [GLOBAL] Connected to DB");
  } catch (error) {
    console.error("❌ Sequelize connection error:", error.message);
    throw error;
  }

  return sequelize;
};
