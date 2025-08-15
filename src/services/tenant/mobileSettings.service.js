import { getOrgDb } from "../../config/orgDatabase.js";

export const createMobileFieldService = async (orgDbName, data) => {
  const models = await getOrgDb(orgDbName);
  return await models.MobileSetting.create(data);
};

export const getMobileSettingsService = async (orgDbName) => {
  const models = await getOrgDb(orgDbName);
  return await models.MobileSetting.findAll();
};

export const updateMobileFieldService = async (orgDbName, id, updateData) => {
  const models = await getOrgDb(orgDbName);
  const field = await models.MobileSetting.findByPk(id);
  if (!field) throw new Error("Field not found");

  await field.update(updateData);
  return field;
};
