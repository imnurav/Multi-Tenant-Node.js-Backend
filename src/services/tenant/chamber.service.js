import { getOrgDb } from "../../config/orgDatabase.js";

export const createChamberService = async (orgDbName, data, user) => {
  const { Chamber } = await getOrgDb(orgDbName);
  return await Chamber.create({ ...data, created_by: user.id });
};

export const getAllChambersService = async (orgDbName) => {
  const { Chamber } = await getOrgDb(orgDbName);
  return await Chamber.findAll();
};

export const deleteChamberService = async (orgDbName, chamberId) => {
  const models = await getOrgDb(orgDbName);
  const chamber = await models.Chamber.findByPk(chamberId);
  if (!chamber) throw new Error("Chamber not found");
  await chamber.destroy();
  return { message: "Chamber deleted" };
};
