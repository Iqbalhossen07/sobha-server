const LunchEveningMenu = require("../models/LunchEveningMenu");
const { cloudinary } = require("../config/cloudinary");

// ১. নতুন মেনু তৈরি (Create)
exports.createLunchEveningMenu = async (req, res) => {
  try {
    const {
      category,
      price,
      starterTitle, // 🎯 নতুন ফিল্ড
      starterDescription,
      mainCoursesTitle, // 🎯 নতুন ফিল্ড
      mainCoursesDescription,
    } = req.body;

    // চেক করা হচ্ছে দুইটা ইমেজই আসছে কি না
    if (!req.files || !req.files.starterImage || !req.files.mainImage) {
      return res
        .status(400)
        .json({ message: "Both Starter and Main Course images are required" });
    }

    const newMenu = new LunchEveningMenu({
      category,
      price,
      starterTitle, // 🎯 ডাটাবেসে সেভ হচ্ছে
      starterDescription,
      mainCoursesTitle, // 🎯 ডাটাবেসে সেভ হচ্ছে
      mainCoursesDescription,
      // প্রথম ইমেজ
      starterImage: req.files.starterImage[0].path,
      starter_public_id: req.files.starterImage[0].filename,
      // দ্বিতীয় ইমেজ
      mainImage: req.files.mainImage[0].path,
      main_public_id: req.files.mainImage[0].filename,
    });

    await newMenu.save();
    res.status(201).json({
      message: "Lunch/Evening Menu added successfully!",
      data: newMenu,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব মেনু দেখা (Read)
// ২. সব মেনু দেখা (Read)
exports.getAllLunchEveningMenus = async (req, res) => {
  try {
    // 🎯 এই লাইনটি যোগ করা হয়েছে: যদি কুয়েরিতে order=1 থাকে তবে পুরনো আগে দেখাবে
    const sortOrder = req.query.order === '1' ? 1 : -1;

    const menus = await LunchEveningMenu.find().sort({ createdAt: sortOrder });
    res.status(200).json(menus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. আপডেট (Update)
exports.updateLunchEveningMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const menu = await LunchEveningMenu.findById(id);
    if (!menu) return res.status(404).json({ message: "Menu not found" });

    // req.body এর ভেতরেই starterTitle এবং mainCoursesTitle চলে আসবে ফ্রন্টএন্ড থেকে
    const updateData = { ...req.body };

    // স্টার্টার ইমেজ আপডেট লজিক
    if (req.files && req.files.starterImage) {
      // 🎯 সেফটি চেক: আইডি থাকলে তবেই ক্লাউডিনারি থেকে ডিলিট হবে
      if (menu.starter_public_id) {
        await cloudinary.uploader.destroy(menu.starter_public_id);
      }
      updateData.starterImage = req.files.starterImage[0].path;
      updateData.starter_public_id = req.files.starterImage[0].filename;
    }

    // মেইন কোর্স ইমেজ আপডেট লজিক
    if (req.files && req.files.mainImage) {
      // 🎯 সেফটি চেক: আইডি থাকলে তবেই ক্লাউডিনারি থেকে ডিলিট হবে
      if (menu.main_public_id) {
        await cloudinary.uploader.destroy(menu.main_public_id);
      }
      updateData.mainImage = req.files.mainImage[0].path;
      updateData.main_public_id = req.files.mainImage[0].filename;
    }

    const updatedMenu = await LunchEveningMenu.findByIdAndUpdate(
      id,
      updateData,
      { new: true },
    );
    res
      .status(200)
      .json({ message: "Menu updated successfully!", data: updatedMenu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৪. ডিলিট (Delete)
exports.deleteLunchEveningMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const menu = await LunchEveningMenu.findById(id);
    if (!menu) return res.status(404).json({ message: "Menu not found" });

    // 🎯 সেফটি চেক: আইডি থাকলে তবেই ক্লাউডিনারি থেকে ডিলিট হবে (Missing parameter error রোধ করতে)
    if (menu.starter_public_id) {
      await cloudinary.uploader.destroy(menu.starter_public_id);
    }
    if (menu.main_public_id) {
      await cloudinary.uploader.destroy(menu.main_public_id);
    }

    await LunchEveningMenu.findByIdAndDelete(id);
    res.status(200).json({ message: "Menu deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
