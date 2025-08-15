import { DataTypes } from "sequelize";
import { TABLE_NAMES } from "../../constants/index.js";

export default (sequelize) =>
  sequelize.define(
    TABLE_NAMES.MOBILE_SETTINGS,
    {
      page: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      created_by: { type: DataTypes.INTEGER, allowNull: false },
      field_key: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      label: DataTypes.STRING,
      placeholder: DataTypes.STRING,
      validation_rules: DataTypes.JSON,
      error_message: DataTypes.STRING,
    },

    {
      indexes: [
        {
          unique: true,
          fields: ["page", "field_key"],
        },
      ],
      timestamps: true,
    }
  );
