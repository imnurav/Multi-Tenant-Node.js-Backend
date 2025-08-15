import express from "express";
import {
  createChamber,
  deleteChamber,
  getAllChambers,
} from "../../controllers/tenant/chamber.controller.js";

const router = express.Router();

router.post("/", createChamber);
router.get("/", getAllChambers);
router.delete("/:id", deleteChamber);

export default router;
