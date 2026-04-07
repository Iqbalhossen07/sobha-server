const mongoose = require("mongoose");

const breakfastSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: String, required: true },
    description: { type: String, required: true }, // CKEditor থেকে HTML ডাটা আসবে
    image: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Breakfast", breakfastSchema);
