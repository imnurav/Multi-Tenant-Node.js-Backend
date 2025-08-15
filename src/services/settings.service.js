import { getGlobalModels } from "../config/globalDb.js";

export const fetchSettingByType = async (type) => {
  const { Setting } = getGlobalModels();

  return await Setting.findOne({ where: { type } });
};

export const upsertSetting = async (type, content, userId) => {
  const { Setting } = getGlobalModels();

  const [setting, created] = await Setting.findOrCreate({
    where: { type },
    defaults: { content, updated_by: userId },
  });

  if (!created) {
    setting.content = content;
    setting.updated_by = userId;
    await setting.save();
  }

  return setting;
};
