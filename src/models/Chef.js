const mongoose = require("mongoose");

const chefSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    designation: { type: String, required: true }, // e.g. Executive Chef, Sous Chef
    image: { type: String, required: true },
    public_id: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Chef", chefSchema);
