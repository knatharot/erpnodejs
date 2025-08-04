import {
  getPurchaseRequestDetails,
  getPurchaseRequestDetail,
  updatePurchaseRequestDetail,
  deletePurchaseRequestDetail,
} from "../../controllers/purchases/purchase.request.detail.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/purchase.request.detail/master/:id", getPurchaseRequestDetails);
router.get("/purchase.request.detail/detail/:id", getPurchaseRequestDetail);

// Post method
router.post("/purchase.request.detail", updatePurchaseRequestDetail);

// Delete method
router.delete("/purchase.request.detail/:id", deletePurchaseRequestDetail);

export default router;
