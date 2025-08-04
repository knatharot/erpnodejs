import {
  getMenuDetails,
  getMenuDetail,
  updateMenuDetail,
  deleteMenuDetail,
  getMenuDetailsAll,
} from "../../../controllers/bases/menus/menu.detail.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/menu.detail/details", getMenuDetailsAll);
router.get("/menu.detail/master/:id", getMenuDetails);
router.get("/menu.detail/detail/:id", getMenuDetail);

// Post method
router.post("/menu.detail", updateMenuDetail);

// Delete method
router.delete("/menu.detail/:id", deleteMenuDetail);

export default router;
