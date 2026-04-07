const express = require("express");
const router = express.Router();
const { upload } = require("../config/cloudinary");
const { protect } = require("../middlewares/authMiddleware");
const {
  login,
  getMe,
  updateProfile,
  changePassword,
} = require("../controllers/authController");

// পাবলিক রাউট
router.post("/login", login);

// প্রটেক্টেড রাউট (লগইন ছাড়া এক্সেস করা যাবে না)
router.get("/me", protect, getMe);
router.put("/update-profile", protect, upload.single("image"), updateProfile);
router.put("/change-password", protect, changePassword);

module.exports = router;
