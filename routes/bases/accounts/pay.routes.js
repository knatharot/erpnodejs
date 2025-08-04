import {
  getPays,
  getPay,
  updatePay,
  deletePay,
} from "../../../controllers/bases/accounts/pay.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/pay", getPays);
router.get("/pay/:id", getPay);

// Post method
router.post("/pay", updatePay);

// Delete method
router.delete("/pay/:id", deletePay);

export default router;
