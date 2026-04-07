const FoodGallery = require("../models/FoodGallery");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন ছবি অ্যাড করা (Upload)
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ message: "Please select an image" });

    const newImage = new FoodGallery({
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newImage.save();
    res
      .status(201)
      .json({ message: "Image added to gallery!", data: newImage });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব ছবি দেখা (Get All)
exports.getGalleryImages = async (req, res) => {
  try {
    const images = await FoodGallery.find().sort({ createdAt: -1 });
    res.status(200).json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. ছবি আপডেট করা (Edit/Update) - নতুন যোগ করা হলো
exports.updateImage = async (req, res) => {
  try {
    const { id } = req.params;

    // যদি নতুন কোনো ফাইল আপলোড করা হয়
    if (req.file) {
      const item = await FoodGallery.findById(id);
      if (!item) return res.status(404).json({ message: "Image not found" });

      // পুরনো ইমেজ ক্লাউডিনারি থেকে ডিলিট করা
      await cloudinary.uploader.destroy(item.public_id);

      // নতুন ডাটা দিয়ে আপডেট
      const updatedGallery = await FoodGallery.findByIdAndUpdate(
        id,
        {
          image: req.file.path,
          public_id: req.file.filename,
        },
        { new: true },
      );

      return res
        .status(200)
        .json({ message: "Gallery image updated!", data: updatedGallery });
    } else {
      return res
        .status(400)
        .json({ message: "No new image provided for update" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ছবি ডিলিট করা (Delete)
exports.deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await FoodGallery.findById(id);
    if (!item) return res.status(404).json({ message: "Image not found" });

    // ক্লাউডিনারি থেকে ডিলিট
    await cloudinary.uploader.destroy(item.public_id);

    // ডাটাবেস থেকে ডিলিট
    await FoodGallery.findByIdAndDelete(id);
    res.status(200).json({ message: "Image removed from gallery!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
