// 📁 src/models/tenant/index.js
import WarehouseModel from "./warehouse.model.js";
import ChamberModel from "./chamber.model.js";
import MobileSettingModel from "./mobileSettings.model.js";

export default (sequelize) => {
  const Warehouse = WarehouseModel(sequelize);
  const Chamber = ChamberModel(sequelize);
  const MobileSetting = MobileSettingModel(sequelize);

  // 🔗 Relations
  Chamber.belongsTo(Warehouse, {
    foreignKey: "warehouse_id",
    onDelete: "CASCADE",
  });
  Warehouse.hasMany(Chamber, {
    foreignKey: "warehouse_id",
    onDelete: "CASCADE",
  });

  return {
    Warehouse,
    Chamber,
    MobileSetting,
  };
};
