import {
  getDepartments,
  getDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../../controllers/bases/employees/department.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/department", getDepartments);
router.get("/department/:id", getDepartment);

// Post method
router.post("/department", updateDepartment);

// Delete method
router.delete("/department/:id", deleteDepartment);

export default router;
