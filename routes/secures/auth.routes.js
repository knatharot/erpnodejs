import express from "express";
import { pool } from "../../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const router = express.Router();

// router.post('/register', async (req, res) => {
//     const {username, email, password} = req.body;
//     try {
//         const db = await connectToDatabase()
//         const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
//         if(rows.length > 0) {
//             return res.status(409).json({message : "user already existed"})
//         }
//         const hashPassword = await bcrypt.hash(password, 10)
//         await db.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
//             [username, email, hashPassword])

//         return res.status(201).json({message: "user created successfully"})
//     } catch(err) {
//         return res.status(500).json(err.message)
//     }
// })

router.post("/auth/login", async (req, res) => {
  let { pemail, ppassword } = "";
  pemail = req.body.email;
  ppassword = req.body.password;

  try {
    const [result] = await pool.execute(`CALL sp_GetUserByEmail(?)`, [pemail]);
    if (result[0].length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }
    const isMatch = await bcrypt.compare(ppassword, result[0][0].password);
    if (!isMatch) {
      return res.status(401).json({ message: "wrong password" });
    }
    const token = jwt.sign(
      { id: result[0][0].user_id },
      process.env.TOKEN_HEADER_KEY,
      {
        expiresIn: "3h",
      }
    );

    return res.status(201).json({ token: token });
  } catch (err) {
    return res.status(500).json(err.message);
  }
});

const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers["authorization"].split(" ")[1];
    if (!token) {
      return res.status(403).json({ message: "No Token Provided" });
    }
    const decoded = jwt.verify(token, process.env.TOKEN_HEADER_KEY);
    req.UserId = decoded.id;
    next();
  } catch (err) {
    return res.status(500).json({ message: "server error" });
  }
};

router.get("/home", verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`CALL sp_GetUser(?)`, [req.UserId]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "user not existed" });
    }

    return res.status(201).json({ user: rows[0] });
  } catch (err) {
    return res.status(500).json({ message: "server error" });
  }
});

export default router;
