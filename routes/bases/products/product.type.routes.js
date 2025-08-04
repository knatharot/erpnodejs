import {
  getProductTypes,
  getProductType,
  updateProductType,
  deleteProductType,
} from "../../../controllers/bases/products/product.type.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/product.type", getProductTypes);
router.get("/product.type/:id", getProductType);

// Post method
router.post("/product.type", updateProductType);

// Delete method
router.delete("/product.type/:id", deleteProductType);

export default router;
