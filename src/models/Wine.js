const mongoose = require("mongoose");

const wineSchema = new mongoose.Schema(
  {
    category: { type: String, required: true }, // Red Wine, White Wine, etc.
    name: { type: String, required: true },
    glassPrice: { type: String, required: false, default: "" }, // ঐচ্ছিক
    bottlePrice: { type: String, required: false, default: "" }, // ঐচ্ছিক
    description: { type: String, required: true }, // CKEditor থেকে আসবে
    image: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Wine", wineSchema);
