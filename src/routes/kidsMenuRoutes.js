const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  createKidsMenu,
  getAllKidsMenus,
  updateKidsMenu,
  deleteKidsMenu,
} = require("../controllers/kidsMenuController");

router.post("/add", upload.single("image"), createKidsMenu);
router.get("/all", getAllKidsMenus);
router.put("/update/:id", upload.single("image"), updateKidsMenu);
router.delete("/delete/:id", deleteKidsMenu);

module.exports = router;
