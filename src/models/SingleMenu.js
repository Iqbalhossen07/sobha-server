const mongoose = require("mongoose");

const singleMenuSchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: String, required: true },
    description: { type: String, required: true }, // CKEditor HTML ডাটা থাকবে
    image: { type: String, required: true },
    public_id: { type: String, required: true }, // ইমেজ ডিলিট করার জন্য লাগবে
  },
  { timestamps: true },
);

module.exports = mongoose.model("SingleMenu", singleMenuSchema);
