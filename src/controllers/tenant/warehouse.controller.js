import {
  createWarehouseService,
  deleteWarehouseService,
  getAllWarehousesService,
} from "../../services/tenant/warehouse.service.js";

export const createWarehouse = async (req, res) => {
  try {
    const { tenantDbName, body, user } = req;
    const warehouse = await createWarehouseService(tenantDbName, {
      ...body,
      created_by: user.id,
    });
    res.status(201).json(warehouse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllWarehouses = async (req, res) => {
  try {
    const warehouses = await getAllWarehousesService(req.tenantDbName);
    res.json(warehouses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteWarehouse = async (req, res) => {
  try {
    const { tenantDbName, params } = req;
    const result = await deleteWarehouseService(tenantDbName, params.id);
    res.json(result);
  } catch (error) {
    const status = error.message === "Warehouse not found" ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};
