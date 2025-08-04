import { updateStatus } from "../../controllers/utilities/utility.controller.js";
import {
  getDocumentNo,
  getPromptPayQRCode,
} from "../../controllers/utilities/utility.controller.js";

import express from "express";

const router = express.Router();

// Get method
router.get("/utility/document.no/:documentNo", getDocumentNo);

// Post method
router.post("/utility/generateQR", getPromptPayQRCode);
router.post("/utility/update.status", updateStatus);

export default router;
