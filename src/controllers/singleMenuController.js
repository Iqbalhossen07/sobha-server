const SingleMenu = require("../models/SingleMenu");
const { cloudinary } = require("../config/cloudinary");

// ১. অ্যাড মেনু (Create)
exports.createSingleMenu = async (req, res) => {
  try {
    const { category, name, price, description } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Image is required" });

    const newMenu = new SingleMenu({
      category,
      name,
      price,
      description,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newMenu.save();
    res
      .status(201)
      .json({ message: "Menu added successfully!", data: newMenu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব মেনু দেখা (Read)
exports.getAllSingleMenus = async (req, res) => {
  try {
    // 🎯 কুয়েরি থেকে অর্ডার বুঝে নেওয়া (ডিফল্ট -1 অর্থাৎ লেটেস্ট আগে)
    // মেইন সাইট থেকে পাঠানোর সময় /all?order=1 এভাবে পাঠালে ওটা সিরিয়াল অনুযায়ী আসবে
    const sortOrder = req.query.order === "1" ? 1 : -1;

    const menus = await SingleMenu.find().sort({ createdAt: sortOrder });

    res.status(200).json(menus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট মেনু (Update)
exports.updateSingleMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    // যদি নতুন ইমেজ আপলোড করা হয়
    if (req.file) {
      const menu = await SingleMenu.findById(id);
      if (menu) await cloudinary.uploader.destroy(menu.public_id); // আগের ইমেজ ডিলিট
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updatedMenu = await SingleMenu.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    res.status(200).json({ message: "Menu updated!", data: updatedMenu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ডিলিট মেনু (Delete)
exports.deleteSingleMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const menu = await SingleMenu.findById(id);
    if (!menu) return res.status(404).json({ message: "Menu not found" });

    await cloudinary.uploader.destroy(menu.public_id); // ক্লাউডিনারি থেকে ইমেজ ডিলিট
    await SingleMenu.findByIdAndDelete(id);

    res.status(200).json({ message: "Menu deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
