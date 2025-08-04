import {
  getTaxs,
  getTax,
  updateTax,
  deleteTax,
} from "../../../controllers/bases/accounts/tax.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/tax", getTaxs);
router.get("/tax/:id", getTax);

// Post method
router.post("/tax", updateTax);

// Delete method
router.delete("/tax/:id", deleteTax);

export default router;
