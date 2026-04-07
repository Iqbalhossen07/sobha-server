const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const {
  createLunchEveningMenu,
  getAllLunchEveningMenus,
  updateLunchEveningMenu,
  deleteLunchEveningMenu,
} = require("../controllers/lunchEveningController");

// 🎯 মাল্টিপল ইমেজ ফিল্ড কনফিগারেশন (Starter এবং Main এর জন্য আলাদা)
const menuUpload = upload.fields([
  { name: "starterImage", maxCount: 1 },
  { name: "mainImage", maxCount: 1 },
]);

// ১. নতুন মেনু তৈরি (Create)
router.post("/add", menuUpload, createLunchEveningMenu);

// ২. সব মেনু দেখা (Read)
router.get("/all", getAllLunchEveningMenus);

// ৩. আপডেট (Update)
router.put("/update/:id", menuUpload, updateLunchEveningMenu);

// ৪. ডিলিট (Delete)
router.delete("/delete/:id", deleteLunchEveningMenu);

module.exports = router;
