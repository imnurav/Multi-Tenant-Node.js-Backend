import express from "express";
import {
  requestPANVerification,
  getPendingRequests,
  markRequestProcessed,
} from "../controllers/pan.controller.js";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";
import { isSubAdmin } from "../middlewares/isSubAdmin.js";

const router = express.Router();

router.post("/request", isAuthenticated, isSubAdmin, requestPANVerification);
router.get("/pending", isAuthenticated, isSuperAdmin, getPendingRequests);
router.post(
  "/processed/:id",
  isAuthenticated,
  isSuperAdmin,
  markRequestProcessed
);

export default router;
