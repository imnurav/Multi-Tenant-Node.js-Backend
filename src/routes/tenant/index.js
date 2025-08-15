import express from "express";
import warehouseRoutes from "./warehouse.routes.js";
import chamberRoutes from "./chamber.routes.js";
import mobileSettingsRoutes from "./mobileSettings.routes.js";
import { isAuthenticated } from "../../middlewares/isAuthenticated.js";
import { isSuperOrSubAdmin } from "../../middlewares/isSuperOrSubAdmin.js";
import { isOrgVerified } from "../../middlewares/isOrgVerified.js";

const router = express.Router();
router.use(isAuthenticated, isSuperOrSubAdmin, isOrgVerified);
router.use("/warehouses", warehouseRoutes);
router.use("/chambers", chamberRoutes);
router.use("/mobile-settings", mobileSettingsRoutes);

export default router;
