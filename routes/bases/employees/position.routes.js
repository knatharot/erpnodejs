import {
  getPositions,
  getPosition,
  updatePosition,
  deletePosition,
} from "../../../controllers/bases/employees/position.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/position", getPositions);
router.get("/position/:id", getPosition);

// Post method
router.post("/position", updatePosition);

// Delete method
router.delete("/position/:id", deletePosition);

export default router;
