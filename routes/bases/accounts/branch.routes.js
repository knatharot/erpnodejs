import {
  getBranchs,
  getBranch,
  updateBranch,
  deleteBranch,
} from "../../../controllers/bases/accounts/branch.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/branch", getBranchs);
router.get("/branch/:id", getBranch);

// Post method
router.post("/branch", updateBranch);

// Delete method
router.delete("/branch/:id", deleteBranch);

export default router;
