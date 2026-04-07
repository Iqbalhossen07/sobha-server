const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
  bulkDeleteBookings,
} = require("../controllers/bookingController");

// ওয়েবসাইট থেকে বুকিং করার জন্য
router.post("/create", createBooking);

// এডমিন প্যানেল থেকে সব বুকিং দেখার জন্য
router.get("/all", getAllBookings);

router.delete("/delete/:id", deleteBooking);

router.post("/bulk-delete", bulkDeleteBookings);

// এডমিন বুকিং কনফার্ম বা ক্যান্সেল করার জন্য
router.patch("/status/:id", updateBookingStatus);

module.exports = router;
