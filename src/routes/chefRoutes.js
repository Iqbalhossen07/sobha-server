const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  addChef,
  getAllChefs,
  updateChef,
  deleteChef,
} = require("../controllers/chefController");

router.post("/add", upload.single("image"), addChef);
router.get("/all", getAllChefs);
router.put("/update/:id", upload.single("image"), updateChef);
router.delete("/delete/:id", deleteChef);

module.exports = router;
