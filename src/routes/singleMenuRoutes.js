const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  createSingleMenu,
  getAllSingleMenus,
  updateSingleMenu,
  deleteSingleMenu,
} = require("../controllers/singleMenuController");

router.post("/add", upload.single("image"), createSingleMenu);
router.get("/all", getAllSingleMenus);
router.put("/update/:id", upload.single("image"), updateSingleMenu);
router.delete("/delete/:id", deleteSingleMenu);

module.exports = router;
