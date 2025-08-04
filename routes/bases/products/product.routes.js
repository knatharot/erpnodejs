import {
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../../../controllers/bases/products/product.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/product", getProducts);
router.get("/product/:id", getProduct);

// Post method
router.post("/product", updateProduct);

// Delete method
router.delete("/product/:id", deleteProduct);

export default router;
