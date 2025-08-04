import {
  getWarehouses,
  getWarehouse,
  updateWarehouse,
  deleteWarehouse,
} from "../../../controllers/bases/products/warehouse.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/warehouse", getWarehouses);
router.get("/warehouse/:id", getWarehouse);

// Post method
router.post("/warehouse", updateWarehouse);

// Delete method
router.delete("/warehouse/:id", deleteWarehouse);

export default router;
