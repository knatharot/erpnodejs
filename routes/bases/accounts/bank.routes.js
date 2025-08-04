import {
  getBanks,
  getBank,
  updateBank,
  deleteBank,
} from "../../../controllers/bases/accounts/bank.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/bank", getBanks);
router.get("/bank/:id", getBank);

// Post method
router.post("/bank", updateBank);

// Delete method
router.delete("/bank/:id", deleteBank);

export default router;
