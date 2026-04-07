const mongoose = require("mongoose");

const dessertSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: String, required: true },
    description: { type: String, required: true }, // CKEditor HTML ডাটা
    image: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Dessert", dessertSchema);
