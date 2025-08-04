import {
  getSuppliers,
  getSupplier,
  updateSupplier,
  deleteSupplier,
} from "../../../controllers/bases/suppliers/supplier.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/supplier", getSuppliers);
router.get("/supplier/:id", getSupplier);

// Post method
router.post("/supplier", updateSupplier);

// Delete method
router.delete("/supplier/:id", deleteSupplier);

export default router;
