const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
require("dotenv").config();

// ১. ক্লাউডিনারি কনফিগারেশন
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ২. ডাইনামিক স্টোরেজ লজিক
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    // কন্ট্রোলার থেকে আমরা folder_name পাঠিয়ে ফোল্ডার ডাইনামিক করবো
    // যেমন: sobha/menu, sobha/gallery ইত্যাদি
    const folderPath = req.body.folder || "sobha_restaurant/general";

    return {
      folder: folderPath,
      transformation: [
        { width: 1200, crop: "limit" }, // বড় ইমেজ অটো রিসাইজ হবে
        { quality: "auto", fetch_format: "auto" }, // অপ্টিমাইজড ফরম্যাট
      ],
      public_id: `sobha-${Date.now()}-${file.originalname.split(".")[0]}`,
    };
  },
});

const upload = multer({ storage: storage });

console.log("🚀 [System] Cloudinary Dynamic Engine Ready!");

module.exports = { upload, cloudinary };
