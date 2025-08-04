import {
  getAccountGroups,
  getAccountGroup,
  updateAccountGroup,
  deleteAccountGroup,
} from "../../../controllers/bases/accounts/account.group.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/account.group", getAccountGroups);
router.get("/account.group/:id", getAccountGroup);

// Post method
router.post("/account.group", updateAccountGroup);

// Delete method
router.delete("/account.group/:id", deleteAccountGroup);

export default router;
