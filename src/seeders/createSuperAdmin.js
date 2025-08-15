// 📁 src/seeders/createSuperAdmin.js
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

import { connectDatabase } from "../config/db.config.js";
import initializeModels from "../models/index.js";
import { ROLES, STATUS } from "../constants/index.js";
import { hashPassword } from "../utils/hash.js";

const seedSuperAdmin = async () => {
  try {
    const sequelize = await connectDatabase();
    const models = await initializeModels(sequelize);
    const { User } = models;
    const existingAdmin = await User.findOne({
      where: { email: "superadmin@example.com" },
    });
    if (existingAdmin) {
      console.log("⚠️ Super admin already exists.");
      return process.exit(0);
    }
    const hashedPassword = await hashPassword("SuperSecure@123");
    await User.create({
      name: "Super Admin",
      email: "superadmin@example.com",
      password: hashedPassword,
      role: ROLES.SUPER_ADMIN,
      status: STATUS.ACTIVE,
    });

    console.log("✅ Super admin created successfully.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Failed to seed super admin:", error.message);
    process.exit(1);
  }
};

seedSuperAdmin();
