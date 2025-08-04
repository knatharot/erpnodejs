import {
  getReportGroups,
  getReportGroup,
  updateReportGroup,
  deleteReportGroup,
} from "../../../controllers/bases/reports/report.group.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/report.group", getReportGroups);
router.get("/report.group/:id", getReportGroup);

// Post method
router.post("/report.group", updateReportGroup);

// Delete method
router.delete("/report.group/:id", deleteReportGroup);

export default router;
