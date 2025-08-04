import {
  uploadImageUser,
  uploadImageProduct,
  uploadImageEmployee,
} from "../../controllers/images/upload.controller.js";

import express from "express";

const router = express.Router();

// Post method
router.post(
  "/upload.user",
  uploadImageUser.single("photo_file_name"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).send("No file uploaded.");
    }
    res.send(req.file);
  }
);

router.post(
  "/upload.employee",
  uploadImageEmployee.single("photo_file_name"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).send("No file uploaded.");
    }
    res.send(req.file);
  }
);

router.post(
  "/upload.product",
  uploadImageProduct.single("photo_file_name"),
  (req, res) => {
    // req.file จะมีข้อมูลไฟล์ที่ถูกอัปโหลด
    // req.body จะมีข้อมูล field อื่นๆ ที่ส่งมาพร้อมกับไฟล์
    if (!req.file) {
      return res.status(400).send("No file uploaded.");
    }

    // console.log("File uploaded:", req.file);
    // console.log("Original Name:", req.file.originalname);
    // console.log("New Filename:", req.file.filename);
    // console.log("Username from body:", req.body.username);

    // const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
    //   req.file.filename
    // }`;

    // res.status(200).json({
    //   message: "File uploaded successfully!",
    //   filename: req.file.filename,
    //   imageUrl: imageUrl,
    // });
    res.send(req.file);
  }
);

export default router;
