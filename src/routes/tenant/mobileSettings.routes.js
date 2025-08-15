import express from "express";
import {
  createMobileField,
  getMobileSettings,
  updateMobileField,
} from "../../controllers/tenant/mobileSettings.controller.js";

const router = express.Router();

router.get("/", getMobileSettings);
router.post("/", createMobileField);
router.put("/:id", updateMobileField);

export default router;
