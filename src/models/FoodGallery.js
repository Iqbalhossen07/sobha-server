const mongoose = require("mongoose");

const foodGallerySchema = new mongoose.Schema(
  {
    image: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("FoodGallery", foodGallerySchema);
