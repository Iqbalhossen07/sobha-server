const KidsMenu = require("../models/KidsMenu");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন কিডস মেনু অ্যাড করা
exports.createKidsMenu = async (req, res) => {
  try {
    const { name, price } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });

    const newKidsMenu = new KidsMenu({
      name,
      price,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newKidsMenu.save();
    res
      .status(201)
      .json({ message: "Kids menu item added!", data: newKidsMenu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব কিডস মেনু দেখা (Read with Sort)
exports.getAllKidsMenus = async (req, res) => {
  try {
    // 🎯 মেইন সাইটের জন্য সিরিয়াল ঠিক রাখা
    const sortOrder = req.query.order === '1' ? 1 : -1;

    const items = await KidsMenu.find().sort({ createdAt: sortOrder });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট করা
exports.updateKidsMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      const item = await KidsMenu.findById(id);
      if (item) await cloudinary.uploader.destroy(item.public_id);
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updatedItem = await KidsMenu.findByIdAndUpdate(id, updateData, {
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
exports.deleteKidsMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await KidsMenu.findById(id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    await cloudinary.uploader.destroy(item.public_id);
    await KidsMenu.findByIdAndDelete(id);
    res.status(200).json({ message: "Deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
