import express from "express";
import {
  createWarehouse,
  deleteWarehouse,
  getAllWarehouses,
} from "../../controllers/tenant/warehouse.controller.js";

const router = express.Router();

router.post("/", createWarehouse);
router.get("/", getAllWarehouses);
router.delete("/:id", deleteWarehouse);

export default router;
