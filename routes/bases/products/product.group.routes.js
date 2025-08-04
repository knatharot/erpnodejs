import {
  getProductGroups,
  getProductGroup,
  updateProductGroup,
  deleteProductGroup,
} from "../../../controllers/bases/products/product.group.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/product.group", getProductGroups);
router.get("/product.group/:id", getProductGroup);

// Post method
router.post("/product.group", updateProductGroup);

// Delete method
router.delete("/product.group/:id", deleteProductGroup);

export default router;
