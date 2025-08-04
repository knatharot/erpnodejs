import {
  getPurchaseOrderDetails,
  getPurchaseOrderDetail,
  updatePurchaseOrderDetail,
  deletePurchaseOrderDetail,
} from "../../controllers/purchases/purchase.order.detail.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/purchase.order.detail/master/:id", getPurchaseOrderDetails);
router.get("/purchase.order.detail/detail/:id", getPurchaseOrderDetail);

// Post method
router.post("/purchase.order.detail", updatePurchaseOrderDetail);

// Delete method
router.delete("/purchase.order.detail/:id", deletePurchaseOrderDetail);

export default router;
