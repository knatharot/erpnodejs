import {
  getPurchaseOrders,
  getPurchaseOrder,
  updatePurchaseOrder,
  deletePurchaseOrder,
} from "../../controllers/purchases/purchase.order.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/purchase.order", getPurchaseOrders);
router.get("/purchase.order/:id", getPurchaseOrder);

// Post method
router.post("/purchase.order", updatePurchaseOrder);

// Delete method
router.delete("/purchase.order/:id", deletePurchaseOrder);

export default router;
