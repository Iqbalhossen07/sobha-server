const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  createDessert,
  getAllDesserts,
  updateDessert,
  deleteDessert,
} = require("../controllers/dessertController");

router.post("/add", upload.single("image"), createDessert);
router.get("/all", getAllDesserts);
router.put("/update/:id", upload.single("image"), updateDessert);
router.delete("/delete/:id", deleteDessert);

module.exports = router;
