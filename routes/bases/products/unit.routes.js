import {
  getUnits,
  getUnit,
  updateUnit,
  deleteUnit,
} from "../../../controllers/bases/products/unit.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/unit", getUnits);
router.get("/unit/:id", getUnit);

// Post method
router.post("/unit", updateUnit);

// Delete method
router.delete("/unit/:id", deleteUnit);

export default router;
