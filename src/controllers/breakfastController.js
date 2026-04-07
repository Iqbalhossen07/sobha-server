const Breakfast = require("../models/Breakfast");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন ব্রেকফাস্ট আইটেম অ্যাড করা
exports.createBreakfast = async (req, res) => {
  try {
    const { category, name, price, description } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });

    const newBreakfast = new Breakfast({
      category,
      name,
      price,
      description,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newBreakfast.save();
    res
      .status(201)
      .json({ message: "Breakfast item added!", data: newBreakfast });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব ব্রেকফাস্ট আইটেম দেখা
exports.getAllBreakfasts = async (req, res) => {
  try {
    // 🎯 কুয়েরি থেকে অর্ডার বুঝে নেওয়া (order=1 হলে পুরনো আগে)
    const sortOrder = req.query.order === "1" ? 1 : -1;

    const items = await Breakfast.find().sort({ createdAt: sortOrder });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট করা
exports.updateBreakfast = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      const item = await Breakfast.findById(id);
      if (item) await cloudinary.uploader.destroy(item.public_id);
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updatedItem = await Breakfast.findByIdAndUpdate(id, updateData, {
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
exports.deleteBreakfast = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Breakfast.findById(id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    await cloudinary.uploader.destroy(item.public_id);
    await Breakfast.findByIdAndDelete(id);
    res.status(200).json({ message: "Deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
