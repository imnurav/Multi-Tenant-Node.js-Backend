import {
  fetchSettingByType,
  upsertSetting,
} from "../services/settings.service.js";

export const getSettings = async (req, res) => {
  const { type } = req.params;
  try {
    const setting = await fetchSettingByType(type);
    res.json(setting || { content: "" });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching settings",
      error: error.message,
    });
  }
};

export const updateSettings = async (req, res) => {
  const { type } = req.params;
  const { content } = req.body;

  try {
    const setting = await upsertSetting(type, content, req.user.id);
    res.json(setting);
  } catch (error) {
    res.status(500).json({
      message: "Error updating settings",
      error: error.message,
    });
  }
};
