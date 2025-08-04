import {
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} from "../../../controllers/bases/employees/employee.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/employee", getEmployees);
router.get("/employee/:id", getEmployee);

// Post method
router.post("/employee", updateEmployee);

// Delete method
router.delete("/employee/:id", deleteEmployee);

export default router;
