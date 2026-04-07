const mongoose = require("mongoose");

const lunchEveningMenuSchema = new mongoose.Schema(
  {
    category: { type: String, required: true }, // যেমন: Lunch Special / Evening Special
    price: { type: String, required: true }, // যেমন: Any 2 Courses £17.95

    // Starter Section
    starterTitle: { type: String, required: true }, // 🎯 নতুন ফিল্ড: স্টার্টারের টাইটেল
    starterDescription: { type: String, required: true }, // CKEditor ডাটা
    starterImage: { type: String, required: true },
    starter_public_id: { type: String, required: true },

    // Main Courses Section
    mainCoursesTitle: { type: String, required: true }, // 🎯 নতুন ফিল্ড: মেইন কোর্সের টাইটেল
    mainCoursesDescription: { type: String, required: true }, // CKEditor ডাটা
    mainImage: { type: String, required: true },
    main_public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("LunchEveningMenu", lunchEveningMenuSchema);
