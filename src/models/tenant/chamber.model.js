import { DataTypes } from "sequelize";
import { TABLE_NAMES } from "../../constants/index.js";

export default (sequelize) =>
  sequelize.define(
    TABLE_NAMES.CHAMBERS,
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      type: DataTypes.ENUM(
        "cold",
        "frozen",
        "ambient",
        "humidity-controlled",
        "pharma"
      ),
      warehouse_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      created_by: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      indexes: [
        {
          unique: true,
          fields: ["name", "warehouse_id"],
        },
      ],
      timestamps: true,
    }
  );
