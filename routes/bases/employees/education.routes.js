import {
  getEducations,
  getEducation,
  updateEducation,
  deleteEducation,
} from "../../../controllers/bases/employees/education.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/education", getEducations);
router.get("/education/:id", getEducation);

// Post method
router.post("/education", updateEducation);

// Delete method
router.delete("/education/:id", deleteEducation);

export default router;
