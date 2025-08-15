import { DataTypes } from "sequelize";
import { TABLE_NAMES } from "../../constants/index.js";

export default (sequelize) =>
  sequelize.define(
    TABLE_NAMES.WAREHOUSES,
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      created_by: { type: DataTypes.INTEGER, allowNull: false },
      location: DataTypes.STRING,
      capacity: DataTypes.INTEGER,
    },
    {
      timestamps: true,
    }
  );
