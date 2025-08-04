import {
  getCustomerGroups,
  getCustomerGroup,
  updateCustomerGroup,
  deleteCustomerGroup,
} from "../../../controllers/bases/customers/customer.group.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/customer.group", getCustomerGroups);
router.get("/customer.group/:id", getCustomerGroup);

// Post method
router.post("/customer.group", updateCustomerGroup);

// Delete method
router.delete("/customer.group/:id", deleteCustomerGroup);

export default router;
