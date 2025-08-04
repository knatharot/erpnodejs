import {
  getCurrencies,
  getCurrency,
  updateCurrency,
  deleteCurrency,
} from "../../../controllers/bases/accounts/currency.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/currency", getCurrencies);
router.get("/currency/:id", getCurrency);

// Post method
router.post("/currency", updateCurrency);

// Delete method
router.delete("/currency/:id", deleteCurrency);

export default router;
