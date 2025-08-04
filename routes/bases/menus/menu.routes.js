import {
  getMenus,
  getMenu,
  updateMenu,
  deleteMenu,
} from "../../../controllers/bases/menus/menu.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/menu", getMenus);
router.get("/menu/:id", getMenu);

// Post method
router.post("/menu", updateMenu);

// Delete method
router.delete("/menu/:id", deleteMenu);

export default router;
