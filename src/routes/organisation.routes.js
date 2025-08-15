import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import { isSuperAdmin } from "../middlewares/isSuperAdmin.js";
import { isSubAdmin } from "../middlewares/isSubAdmin.js";
import {
  createOrganisation,
  deleteOrganisation,
  getAllOrganisations,
  requestPANReupload,
  uploadPAN,
  verifyPAN,
} from "../controllers/organisation.controller.js";
import upload from "../middlewares/multer.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createOrgSchema } from "../validations/org.validator.js";
import { isSuperOrSubAdmin } from "../middlewares/isSuperOrSubAdmin.js";

const router = express.Router();
router.use(isAuthenticated);
router.post(
  "/",
  isSuperOrSubAdmin,
  upload.single("pan_card_file"),
  validate(createOrgSchema),
  createOrganisation
);
router.get("/", isSuperAdmin, getAllOrganisations);

router.post("/upload-pan", isSuperOrSubAdmin, uploadPAN);
// router.post("/request-reupload", isSubAdmin, requestPANReupload);

router.post("/verify-pan/:orgId", isSuperAdmin, verifyPAN);
router.delete("/:id", isSuperAdmin, deleteOrganisation);

export default router;
