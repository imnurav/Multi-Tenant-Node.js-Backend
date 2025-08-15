import express from "express";
import authRoutes from "./auth.routes.js";
import organisationRoutes from "./organisation.routes.js";
import panRoutes from "./pan.routes.js";
import settingsRoutes from "./settings.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/organisation", organisationRoutes);
router.use("/pan", panRoutes);
router.use("/settings", settingsRoutes);

export default router;
