import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import {
  changePassword,
  createSubAdmin,
  getAllUsers,
  login,
} from "../controllers/auth.controller.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";
import { isSubAdmin } from "../middlewares/isSubAdmin.js";
const router = express.Router();

router.post("/login", login);
router.post("/change-password", isAuthenticated, changePassword);
router.post("/create-user", isAuthenticated, isSuperAdmin, createSubAdmin);
router.get("/user", isSuperAdmin, getAllUsers);

export default router;
