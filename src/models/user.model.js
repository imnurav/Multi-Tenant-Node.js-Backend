import { DataTypes } from "sequelize";
import { ROLES, STATUS, TABLE_NAMES } from "../constants/index.js";

export default (sequelize) =>
  sequelize.define(
    TABLE_NAMES.USERS,
    {
      name: DataTypes.STRING,
      email: { type: DataTypes.STRING, unique: true },
      password: DataTypes.STRING,
      role: DataTypes.ENUM(ROLES.SUPER_ADMIN, ROLES.SUB_ADMIN),
      org_id: { type: DataTypes.INTEGER, allowNull: true },
      status: {
        type: DataTypes.ENUM(STATUS.ACTIVE, STATUS.INACTIVE),
        defaultValue: STATUS.ACTIVE,
      },
    },
    {
      timestamps: true,
    }
  );
