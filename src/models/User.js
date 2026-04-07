const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // এই নিচের দুইটা ফিল্ড এড না করলে ইমেজ সেভ হবে না ভাই
    image: { type: String, default: "" },
    photo_id: { type: String, default: "" },
    role: { type: String, default: "admin" },
  },
  { timestamps: true },
);

// পাসওয়ার্ড হ্যাশ করার আগের হুক (next ছাড়া ভার্সন)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
