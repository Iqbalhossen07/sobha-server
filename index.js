const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Atlas Connected Successfully!");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

connectDB();


const singleMenuRoutes = require("./src/routes/singleMenuRoutes");
const lunchEveningRoutes = require("./src/routes/lunchEveningRoutes");
const breakfastRoutes = require("./src/routes/breakfastRoutes");
const kidsMenuRoutes = require("./src/routes/kidsMenuRoutes");
const dessertRoutes = require("./src/routes/dessertRoutes");
const wineRoutes = require("./src/routes/wineRoutes");
const foodGalleryRoutes = require("./src/routes/foodGalleryRoutes");
const basicGalleryRoutes = require("./src/routes/basicGalleryRoutes");
const chefRoutes = require("./src/routes/chefRoutes");
const contactRoutes = require("./src/routes/contactRoutes");
const bookingRoutes = require("./src/routes/bookingRoutes");
const authRoutes = require("./src/routes/authRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");







app.use("/api/single-menu", singleMenuRoutes);
app.use("/api/lunch-evening", lunchEveningRoutes);
app.use("/api/breakfast", breakfastRoutes);
app.use("/api/kids-menu", kidsMenuRoutes);
app.use("/api/dessert", dessertRoutes);
app.use("/api/wine", wineRoutes);
app.use("/api/food-gallery", foodGalleryRoutes);
app.use("/api/basic-gallery", basicGalleryRoutes);
app.use("/api/chefs", chefRoutes);
app.use("/api/contact-info", contactRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);





// Root Route
app.get("/", (req, res) => {
  res.send("SoBha Restaurant Server is Running... 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is breathing on port ${PORT} ⚡`);
});
