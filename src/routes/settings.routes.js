import express from "express";
import {
  updateSettings,
  getSettings,
} from "../controllers/settings.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";


const router = express.Router();

router.get("/:type", getSettings);
router.post("/:type", isAuthenticated, isSuperAdmin, updateSettings);

export default router;
