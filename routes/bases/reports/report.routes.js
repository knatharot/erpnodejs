import {
  getReports,
  getReport,
  updateReport,
  deleteReport,
} from "../../../controllers/bases/reports/report.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/report", getReports);
router.get("/report/:id", getReport);

// Post method
router.post("/report", updateReport);

// Delete method
router.delete("/report/:id", deleteReport);

export default router;
