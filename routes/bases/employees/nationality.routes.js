import {
  getNationalities,
  getNationality,
  updateNationality,
  deleteNationality,
} from "../../../controllers/bases/employees/nationality.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/nationality", getNationalities);
router.get("/nationality/:id", getNationality);

// Post method
router.post("/nationality", updateNationality);

// Delete method
router.delete("/nationality/:id", deleteNationality);

export default router;
