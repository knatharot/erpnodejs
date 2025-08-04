import {
  getPurchaseRequests,
  getPurchaseRequest,
  updatePurchaseRequest,
  deletePurchaseRequest,
} from "../../controllers/purchases/purchase.request.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/purchase.request", getPurchaseRequests);
router.get("/purchase.request/:id", getPurchaseRequest);

// Post method
router.post("/purchase.request", updatePurchaseRequest);

// Delete method
router.delete("/purchase.request/:id", deletePurchaseRequest);

export default router;
