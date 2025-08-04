import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// configurations
dotenv.config();

export const auth = (req, res, next) => {
  try {
    //code
    const token = req.header("x-auth-token");
    if (!token) {
      return res.status(401).json({
        message: "No token, authorization denied!!",
      });
    }
    const verifyToken = jwt.verify(
      token,
      process.env.TOKEN_HEADER_KEY,
      (err, decode) => {
        if (err) {
          return res.status(401).json({ message: "Token is not invalid" });
        } else {
          // console.log(decode);
          req.user = decode;
          next();
        }
      }
    );
  } catch (err) {
    // err
    console.log("Something wrong in middleware");
    res.status(500).json({ message: "Server Error!!" });
  }
};

export default auth;
