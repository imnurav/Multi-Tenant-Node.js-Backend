import {
  createMobileFieldService,
  getMobileSettingsService,
  updateMobileFieldService,
} from "../../services/tenant/mobileSettings.service.js";

export const createMobileField = async (req, res) => {
  try {
    const { tenantDbName, body, user } = req;
    const field = await createMobileFieldService(tenantDbName, {
      ...body,
      created_by: user.id,
    });
    res.status(201).json(field);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMobileSettings = async (req, res) => {
  try {
    const settings = await getMobileSettingsService(req.tenantDbName);
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateMobileField = async (req, res) => {
  try {
    const { tenantDbName, params, body } = req;
    const updatedField = await updateMobileFieldService(
      tenantDbName,
      params.id,
      { ...body, created_by: user.id }
    );
    res.json(updatedField);
  } catch (error) {
    const status = error.message === "Field not found" ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};
