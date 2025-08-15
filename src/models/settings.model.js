import { DataTypes } from "sequelize";
import { SETTING_TYPE, TABLE_NAMES } from "../constants/index.js";

export default (sequelize) =>
  sequelize.define(
    TABLE_NAMES.GENERAL_SETTINGS,
    {
      type: DataTypes.ENUM(SETTING_TYPE.TERMS, SETTING_TYPE.PRIVACY),
      content: DataTypes.TEXT,
      updated_by: DataTypes.INTEGER,
    },
    {
      timestamps: true,
    }
  );
