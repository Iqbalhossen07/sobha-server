const Chef = require("../models/Chef");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন শেফ অ্যাড করা (Create)
exports.addChef = async (req, res) => {
  try {
    const { name, designation } = req.body;
    if (!req.file)
      return res.status(400).json({ message: "Chef image is required" });

    const newChef = new Chef({
      name,
      designation,
      image: req.file.path,
      public_id: req.file.filename,
    });

    await newChef.save();
    res
      .status(201)
      .json({ message: "Chef added successfully!", data: newChef });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব শেফ দেখা (Get All)
exports.getAllChefs = async (req, res) => {
  try {
    const chefs = await Chef.find().sort({ createdAt: 1 }); // সিরিয়াল অনুযায়ী দেখাবে
    res.status(200).json(chefs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট করা (Update)
exports.updateChef = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      const chef = await Chef.findById(id);
      if (chef) await cloudinary.uploader.destroy(chef.public_id);
      updateData.image = req.file.path;
      updateData.public_id = req.file.filename;
    }

    const updatedChef = await Chef.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    res
      .status(200)
      .json({ message: "Chef updated successfully!", data: updatedChef });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ডিলিট করা (Delete)
exports.deleteChef = async (req, res) => {
  try {
    const { id } = req.params;
    const chef = await Chef.findById(id);
    if (!chef) return res.status(404).json({ message: "Chef not found" });

    await cloudinary.uploader.destroy(chef.public_id);
    await Chef.findByIdAndDelete(id);
    res.status(200).json({ message: "Chef removed successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
