const BasicGallery = require("../models/BasicGallery");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন আইটেম অ্যাড করা (Create)
exports.uploadToBasicGallery = async (req, res) => {
  try {
    const { title } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });

    const newEntry = new BasicGallery({
      title,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newEntry.save();
    res.status(201).json({ message: "Gallery item added!", data: newEntry });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব আইটেম দেখা (Get All)
exports.getBasicGallery = async (req, res) => {
  try {
    const items = await BasicGallery.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট করা (Update Title or Image)
exports.updateBasicGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    const updateData = { title };

    if (req.file) {
      const item = await BasicGallery.findById(id);
      if (item) await cloudinary.uploader.destroy(item.public_id);
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updated = await BasicGallery.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    res.status(200).json({ message: "Updated successfully!", data: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ডিলিট করা (Delete)
exports.deleteFromBasicGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await BasicGallery.findById(id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    await cloudinary.uploader.destroy(item.public_id);
    await BasicGallery.findByIdAndDelete(id);
    res.status(200).json({ message: "Item removed successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
