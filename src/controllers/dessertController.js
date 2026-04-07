const Dessert = require("../models/Dessert");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন ডেজার্ট অ্যাড করা
exports.createDessert = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });

    const newDessert = new Dessert({
      name,
      price,
      description,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newDessert.save();
    res.status(201).json({ message: "Dessert item added!", data: newDessert });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব ডেজার্ট দেখা
// সব ডেজার্ট দেখা (Read with Sort)
exports.getAllDesserts = async (req, res) => {
  try {
    // 🎯 মেইন সাইটের জন্য সিরিয়াল ঠিক রাখা
    const sortOrder = req.query.order === '1' ? 1 : -1;

    const items = await Dessert.find().sort({ createdAt: sortOrder });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট করা
exports.updateDessert = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      const item = await Dessert.findById(id);
      if (item) await cloudinary.uploader.destroy(item.public_id);
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updatedItem = await Dessert.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    res
      .status(200)
      .json({ message: "Updated successfully!", data: updatedItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ডিলিট করা
exports.deleteDessert = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Dessert.findById(id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    await cloudinary.uploader.destroy(item.public_id);
    await Dessert.findByIdAndDelete(id);
    res.status(200).json({ message: "Deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
