const SingleMenu = require("../models/SingleMenu");
const LunchEveningMenu = require("../models/LunchEveningMenu");
const Breakfast = require("../models/Breakfast");
const KidsMenu = require("../models/KidsMenu");
const Dessert = require("../models/Dessert");
const Wine = require("../models/Wine");
const FoodGallery = require("../models/FoodGallery");
const BasicGallery = require("../models/BasicGallery");
const Chef = require("../models/Chef");
const Booking = require("../models/Booking");

exports.getDashboardStats = async (req, res) => {
  try {
    // সব কাউন্ট একসাথে প্যারালাল-এ করা হচ্ছে স্পিড বাড়ানোর জন্য
    const [
      singleMenus,
      lunchEvening,
      breakfast,
      kids,
      desserts,
      wines,
      foodGals,
      basicGals,
      chefs,
      bookings,
      recentMessages,
    ] = await Promise.all([
      SingleMenu.countDocuments(),
      LunchEveningMenu.countDocuments(),
      Breakfast.countDocuments(),
      KidsMenu.countDocuments(),
      Dessert.countDocuments(),
      Wine.countDocuments(),
      FoodGallery.countDocuments(),
      BasicGallery.countDocuments(),
      Chef.countDocuments(),
      Booking.countDocuments(),
      Booking.find().sort({ createdAt: -1 }).limit(3), // লেটেস্ট ৩ টা মেসেজ
    ]);

    res.status(200).json({
      counts: {
        singleMenus,
        lunchEvening,
        breakfast,
        kids,
        desserts,
        wines,
        foodGals,
        basicGals,
        chefs,
        bookings,
      },
      recentMessages,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
