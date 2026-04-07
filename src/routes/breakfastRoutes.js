const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  createBreakfast,
  getAllBreakfasts,
  updateBreakfast,
  deleteBreakfast,
} = require("../controllers/breakfastController");

router.post("/add", upload.single("image"), createBreakfast);
router.get("/all", getAllBreakfasts);
router.put("/update/:id", upload.single("image"), updateBreakfast);
router.delete("/delete/:id", deleteBreakfast);

module.exports = router;
