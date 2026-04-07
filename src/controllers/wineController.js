const Wine = require("../models/Wine");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন ওয়াইন অ্যাড করা (Create)
exports.createWine = async (req, res) => {
  try {
    const { category, name, glassPrice, bottlePrice, description } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });

    const newWine = new Wine({
      category,
      name,
      glassPrice,
      bottlePrice,
      description,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newWine.save();
    res
      .status(201)
      .json({ message: "Wine added successfully!", data: newWine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব ওয়াইন দেখা (Read with Sort)
exports.getAllWines = async (req, res) => {
  try {
    // 🎯 মেইন সাইটের জন্য সিরিয়াল ঠিক রাখা
    const sortOrder = req.query.order === '1' ? 1 : -1;

    const wines = await Wine.find().sort({ createdAt: sortOrder });
    res.status(200).json(wines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট করা (Update)
exports.updateWine = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      const wine = await Wine.findById(id);
      if (wine) await cloudinary.uploader.destroy(wine.public_id);
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updatedWine = await Wine.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    res
      .status(200)
      .json({ message: "Wine updated successfully!", data: updatedWine });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ডিলিট করা (Delete)
exports.deleteWine = async (req, res) => {
  try {
    const { id } = req.params;
    const wine = await Wine.findById(id);
    if (!wine) return res.status(404).json({ message: "Wine not found" });

    await cloudinary.uploader.destroy(wine.public_id);
    await Wine.findByIdAndDelete(id);
    res.status(200).json({ message: "Wine deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
