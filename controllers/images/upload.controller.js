import multer from "multer";

// Multer
const storageImageUser = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images/users/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const storageImageEmployee = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images/employees/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const storageImageProduct = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images/products/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
  // destination: function (req, file, cb) {
  //   // กำหนดโฟลเดอร์ปลายทาง
  //   // ต้องสร้างโฟลเดอร์ 'uploads' ไว้ก่อนด้วย
  //   cb(null, "public/images/product/");
  // },
  // filename: function (req, file, cb) {
  //   // --- นี่คือที่ที่เราจะเปลี่ยนชื่อไฟล์ ---
  //   // 1. ดึงค่าจาก req.body (ถ้า FormData มี field อื่นๆ ที่ไม่ใช่ไฟล์)
  //   //    Multer จะ parse req.body ก่อนเข้าถึง filename function
  //   const username = req.body.username;

  //   // 2. ดึงนามสกุลไฟล์เดิม
  //   const fileExtension = path.extname(file.originalname);

  //   // 3. สร้างชื่อไฟล์ใหม่ตามต้องการ
  //   //    ตัวอย่าง: username-timestamp.ext
  //   const newFileName = `${username}-${Date.now()}${fileExtension}`;

  //   // 4. เรียก callback function เพื่อส่งชื่อไฟล์ใหม่ให้ Multer
  //   //    cb(error, filename)
  //   cb(null, newFileName);
  // },
});
// -------

export const uploadImageUser = multer({ storage: storageImageUser });
export const uploadImageEmployee = multer({ storage: storageImageEmployee });
export const uploadImageProduct = multer({ storage: storageImageProduct });
