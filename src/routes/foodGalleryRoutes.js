const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  uploadImage,
  getGalleryImages,
  updateImage, // যোগ করা হলো
  deleteImage,
} = require("../controllers/foodGalleryController");

router.post("/upload", upload.single("image"), uploadImage);
router.get("/all", getGalleryImages);
router.put("/update/:id", upload.single("image"), updateImage); // যোগ করা হলো
router.delete("/delete/:id", deleteImage);

module.exports = router;
