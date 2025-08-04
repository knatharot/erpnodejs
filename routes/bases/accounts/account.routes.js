import {
  getAccounts,
  getAccount,
  updateAccount,
  deleteAccount,
} from "../../../controllers/bases/accounts/account.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/account", getAccounts);
router.get("/account/:id", getAccount);

// Post method
router.post("/account", updateAccount);

// Delete method
router.delete("/account/:id", deleteAccount);

export default router;
