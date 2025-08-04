import {
  getCountries,
  getCountry,
  updateCountry,
  deleteCountry,
} from "../../../controllers/bases/accounts/country.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/country", getCountries);
router.get("/country/:id", getCountry);

// Post method
router.post("/country", updateCountry);

// Delete method
router.delete("/country/:id", deleteCountry);

export default router;
