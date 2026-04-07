const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  createWine,
  getAllWines,
  updateWine,
  deleteWine,
} = require("../controllers/wineController");

router.post("/add", upload.single("image"), createWine);
router.get("/all", getAllWines);
router.put("/update/:id", upload.single("image"), updateWine);
router.delete("/delete/:id", deleteWine);

module.exports = router;
