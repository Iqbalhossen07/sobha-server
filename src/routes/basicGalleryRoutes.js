const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  uploadToBasicGallery,
  getBasicGallery,
  updateBasicGallery,
  deleteFromBasicGallery,
} = require("../controllers/basicGalleryController");

router.post("/upload", upload.single("image"), uploadToBasicGallery);
router.get("/all", getBasicGallery);
router.put("/update/:id", upload.single("image"), updateBasicGallery);
router.delete("/delete/:id", deleteFromBasicGallery);

module.exports = router;
