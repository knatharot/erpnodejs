import { pool } from "../../../config/db.js";
import bcrypt from "bcryptjs";
import jwt, { decode } from "jsonwebtoken";
import dotenv from "dotenv";

// configurations
dotenv.config();

export const getLogin = async (req, res) => {
  let { pfullname, pemail, ppassword } = "";
  pfullname = req.body.fullname;
  pemail = req.body.email;
  ppassword = req.body.password;

  try {
    const [result] = await pool.execute(`CALL sp_GetLogin(?)`, [pemail]);

    if (await bcrypt.compare(ppassword, result[0][0].Password)) {
      // Step 3 Create payload
      const payload = {
        user: result[0][0],
      };
      // Step 4 Create Token
      const token = jwt.sign(payload, process.env.TOKEN_HEADER_KEY, {
        expiresIn: "1d",
      });
      console.log({ success: true, user: payload.user, token });

      res.status(200).send({ success: true, user: payload.user, token });

      // res.send(result[0][0]);
    } else {
      res.status(500).send({ success: false, user: "" });
    }
  } catch (error) {
    console.log("Error.");

    res.status(500).send({ success: false, user: "" });
  }
};

export const getUser = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetUser(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getUsers = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetUsers`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getUserByEmail = async (req, res) => {
  let { pemail, ppassword } = "";
  pemail = req.body.email;
  ppassword = req.body.password;

  try {
    const [result] = await pool.execute(`CALL sp_GetUserByEmail(?)`, [pEmail]);
    if (result[0].length === 0) {
      res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    } else {
      if (await bcrypt.compare(pPassword, result[0][0].Password)) {
        // Step 3 Create payload
        const payload = {
          user: result[0][0],
        };
        // Step 4 Create Token
        const token = jwt.sign(payload, process.env.TOKEN_HEADER_KEY, {
          expiresIn: "1d",
        });
        res.status(200).send({ user: payload.user, token });
      } else {
        // token = "Password";
        res.status(401).json({
          success: false,
          message: "Invalid username or password",
        });
      }
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!(email && password)) {
      res.status(400).send("All input is required");
    }

    // Validate if user exist in our database
    const result = await pool.execute(`CALL sp_LoginUser(?, ?)`, [
      pEmail,
      pPassword,
    ]);

    // if (user && (await bcrypt.compare(password, user.password))) {
    // }

    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateUser = async (req, res) => {
  let { puser_id, pfullname, pemail, ppassword, pimage_file_name } = "";
  puser_id = req.body.user_id;
  pfullname = req.body.fullname;
  pemail = req.body.email;
  ppassword = req.body.password;
  pimage_file_name = req.body.image_file_name;
  // console.log(req.body);

  ppassword = await bcrypt.hash(ppassword, 10);

  try {
    const result = await pool.execute(`CALL sp_UpdateUser(?, ?, ?, ?, ?)`, [
      puser_id,
      pfullname,
      pemail,
      ppassword,
      pimage_file_name,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await pool.execute(`CALL sp_DeleteUser(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const verifyJwt = (req, res, next) => {
  const token = req.headers["access-token"];
  if (!token) {
    return res.json("we need token please provide it for next time");
  } else {
    jwt.verify(token, "jwtSecretKey", (err, decoded) => {
      if (err) {
        res.json("Not Authenticated");
      } else {
        req.UserId = decoded.id;
        next();
      }
    });
  }
};
