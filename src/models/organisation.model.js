import { DataTypes } from "sequelize";
import { PAN_STATUS, TABLE_NAMES } from "../constants/index.js";
import { createConnection } from "mysql2/promise";

export default (sequelize) => {
  const Organisation = sequelize.define(
    TABLE_NAMES.ORGANISATION,
    {
      name: { type: DataTypes.STRING, allowNull: false },
      pan_card_file: { type: DataTypes.STRING },
      pan_card: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true,
        validate: {
          len: {
            args: [10, 10],
            msg: "PAN card must be exactly 10 characters long",
          },
          is: {
            args: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i,
            msg: "PAN card format should be like AAAAA9999A",
          },
        },
      },
      pan_status: {
        type: DataTypes.ENUM(
          PAN_STATUS.PENDING,
          PAN_STATUS.APPROVED,
          PAN_STATUS.REJECTED
        ),
        defaultValue: PAN_STATUS.PENDING,
      },
      rejection_reason: { type: DataTypes.STRING, allowNull: true },
      db_name: { type: DataTypes.STRING, allowNull: true, unique: true },
      created_by: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      timestamps: true,
      hooks: {
        beforeValidate: (org) => {
          if (org.pan_card) {
            org.pan_card = org.pan_card.toUpperCase();
          }
        },
      },
    }
  );

  // Drop tenant DB on org deletion
  Organisation.afterDestroy(async (org, options) => {
    if (org.db_name) {
      const connection = await createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
      });
      await connection.query(`DROP DATABASE IF EXISTS \`${org.db_name}\``);
      await connection.end();
      console.log(`🗑️ Dropped tenant DB: ${org.db_name}`);
    }
  });

  return Organisation;
};
