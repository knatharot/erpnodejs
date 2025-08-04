import {
  getCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../../controllers/bases/customers/customer.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/customer", getCustomers);
router.get("/customer/:id", getCustomer);

// Post method
router.post("/customer", updateCustomer);

// Delete method
router.delete("/customer/:id", deleteCustomer);

export default router;
