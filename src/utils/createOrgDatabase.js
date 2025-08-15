// 📁 src/utils/createOrgDatabase.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const { DB_HOST, DB_USER, DB_PASSWORD } = process.env;

export const createDatabaseIfNotExists = async (dbName) => {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
  await connection.end();

  console.log(`✅ Org DB created: ${dbName}`);
};
