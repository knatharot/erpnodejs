import {
  updateSecure,
  getSecuresByUser,
  deleteSecureByUser,
  getSecureDistinct,
} from "../../controllers/secures/secure.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/secure.distinct/:id", getSecureDistinct);
router.get("/secure/:id", getSecuresByUser);

// Post method
router.post("/secure", updateSecure);

// Delete method
router.delete("/secure/:id", deleteSecureByUser);

export default router;
