import {
  getSupplierGroups,
  getSupplierGroup,
  updateSupplierGroup,
  deleteSupplierGroup,
} from "../../../controllers/bases/suppliers/supplier.group.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/supplier.group", getSupplierGroups);
router.get("/supplier.group/:id", getSupplierGroup);

// Post method
router.post("/supplier.group", updateSupplierGroup);

// Delete method
router.delete("/supplier.group/:id", deleteSupplierGroup);

export default router;
