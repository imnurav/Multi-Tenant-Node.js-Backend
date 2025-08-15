import { connectDatabase } from "./db.config.js";
import initializeModels from "../models/index.js";

let models = null;

export const initGlobalDb = async () => {
  const sequelize = await connectDatabase();
  models = await initializeModels(sequelize);
  return models;
};

export const getGlobalModels = () => {
  if (!models) {
    throw new Error("Global models not initialized yet.");
  }
  return models;
};
