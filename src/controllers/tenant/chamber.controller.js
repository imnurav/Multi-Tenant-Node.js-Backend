import {
  createChamberService,
  deleteChamberService,
  getAllChambersService,
} from "../../services/tenant/chamber.service.js";

export const createChamber = async (req, res) => {
  try {
    const { tenantDbName, body, user } = req;
    const chamber = await createChamberService(tenantDbName, body, user);
    res.status(201).json(chamber);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllChambers = async (req, res) => {
  try {
    const chambers = await getAllChambersService(req.tenantDbName);
    res.json(chambers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteChamber = async (req, res) => {
  try {
    const result = await deleteChamberService(req.tenantDbName, req.params.id);
    res.json(result);
  } catch (error) {
    const status = error.message === "Chamber not found" ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};
