import UserModel from "./user.model.js";
import OrganisationModel from "./organisation.model.js";
import PanModel from "./pan.model.js";
import SettingsModel from "./settings.model.js";

let db = {};

export default async function initializeModels(sequelize) {
  db.User = UserModel(sequelize);
  db.Organisation = OrganisationModel(sequelize);
  db.PanVerification = PanModel(sequelize);
  db.GeneralSetting = SettingsModel(sequelize);

  db.User.belongsTo(db.Organisation, {
    foreignKey: "org_id",
    onDelete: "CASCADE",
  });
  db.Organisation.hasMany(db.User, {
    foreignKey: "org_id",
    onDelete: "CASCADE",
  });

  await sequelize.sync();
  return db;
}
