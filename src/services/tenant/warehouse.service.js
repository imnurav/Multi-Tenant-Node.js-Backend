import { getOrgDb } from "../../config/orgDatabase.js";

export const createWarehouseService = async (orgDbName, data) => {
  const models = await getOrgDb(orgDbName);
  return await models.Warehouse.create(data);
};

export const getAllWarehousesService = async (orgDbName) => {
  const models = await getOrgDb(orgDbName);
  return await models.Warehouse.findAll();
};

export const deleteWarehouseService = async (orgDbName, warehouseId) => {
  const models = await getOrgDb(orgDbName);
  const warehouse = await models.Warehouse.findByPk(warehouseId);

  if (!warehouse) {
    throw new Error("Warehouse not found");
  }

  await warehouse.destroy();
  return { message: "Deleted successfully" };
};
