// import { verify } from "jsonwebtoken";
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserByEmail,
  getLogin,
  // getCurrentAuthUser,
} from "../../../controllers/bases/employees/user.controller.js";
import { auth } from "../../../middleware/auth.middleware.js";
import express from "express";

const router = express.Router();

// Get mothod
router.get("/user", getUsers);
router.get("/user/:id", getUser);
// router.get("/user.login", getLogin);
// router.get("/user.current", auth, getCurrentAuthUser);

// router.get("/checkauth", verifyJwt, (req, res) => {
//   return res.json("Authenticated");
// });

// Post method
// router.post("/user.login", getUserByEmail);
router.post("/user.login", getLogin);
router.post("/user", updateUser);

// Delete method
router.delete("/user/:id", deleteUser);

export default router;
