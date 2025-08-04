import multer from "multer";

const storage = multer.diskStorage({
  // STORAGE OF IMAGE
  destination: function (req, file, callback) {
    callback(null, "public/images");
  },

  //MAKE EACH IMAGE UNIQUE
  filename: function (req, file, callback) {
    callback(null, file.originalname);
  },
});

export default multer({ storage: storage });
