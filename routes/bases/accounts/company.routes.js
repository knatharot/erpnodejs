import {
  getCompanies,
  getCompany,
  updateCompany,
  deleteCompany,
} from "../../../controllers/bases/accounts/company.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/company", getCompanies);
router.get("/company/:id", getCompany);

// Post method
router.post("/company", updateCompany);

// Delete method
router.delete("/company/:id", deleteCompany);

export default router;
