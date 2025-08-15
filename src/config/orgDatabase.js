import { Sequelize } from "sequelize";
import mysql from "mysql2/promise";
import tenantModels from "../models/tenant/index.js";
import dotenv from "dotenv";
dotenv.config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_PORT } = process.env;

const orgConnections = {};

export const getOrgDb = async (dbName) => {
  if (orgConnections[dbName]) return orgConnections[dbName].models;
  const sequelize = new Sequelize(dbName, DB_USER, DB_PASSWORD, {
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
    console.log(`🔗 [ORG:${dbName}] Connected`);

    const models = tenantModels(sequelize);
    console.log({ models });

    await sequelize.sync({ alter: true });
    console.log(`📦 [ORG:${dbName}] Models synced`);

    orgConnections[dbName] = { sequelize, models };
    return models;
  } catch (error) {
    console.error("❌ [ORG] Connection error:", error.message);
    throw error;
  }
};

export const dropOrgDb = async (dbName) => {
  try {
    const connection = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT || 3306,
      user: DB_USER,
      password: DB_PASSWORD,
    });
    await connection.query(`DROP DATABASE IF EXISTS \`${dbName}\`;`);
    await connection.end();
    console.log(`🗑️ [ORG:${dbName}] Dropped`);
  } catch (error) {
    console.error("❌ Error dropping tenant DB:", error.message);
    throw error;
  }
};
export const createOrgDatabase = async (dbName) => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
  await connection.end();
};
