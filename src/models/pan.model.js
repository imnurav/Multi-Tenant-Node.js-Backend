import { DataTypes } from "sequelize";
import { PAN_VERIFICATION, TABLE_NAMES } from "../constants/index.js";

export default (sequelize) =>
  sequelize.define(
    TABLE_NAMES.PAN_VERIFICATION,
    {
      org_id: DataTypes.INTEGER,
      requested_by: DataTypes.INTEGER,
      reason: DataTypes.STRING,
      status: {
        type: DataTypes.ENUM(
          PAN_VERIFICATION.PENDING,
          PAN_VERIFICATION.PROCESSED
        ),
        defaultValue: PAN_VERIFICATION.PENDING,
      },
    },
    {
      timestamps: true,
    }
  );
