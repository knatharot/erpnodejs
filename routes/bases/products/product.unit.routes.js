import {
  getProductUnits,
  getProductUnit,
  updateProductUnit,
  deleteProductUnit,
  getProductUnitsByProduct,
} from "../../../controllers/bases/products/product.unit.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/product.unit/product/:id", getProductUnitsByProduct);
router.get("/product.unit", getProductUnits);
router.get("/product.unit/:id", getProductUnit);

// Post method
router.post("/product.unit", updateProductUnit);

// Delete method
router.delete("/product.unit/:id", deleteProductUnit);

export default router;
