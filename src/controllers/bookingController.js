const Booking = require("../models/Booking");

// ১. নতুন বুকিং তৈরি করা (Customer Side)
exports.createBooking = async (req, res) => {
  try {
    const { name, email, phone, date, persons, notes } = req.body;

    const newBooking = new Booking({
      name,
      email,
      phone,
      date,
      persons,
      notes,
    });

    await newBooking.save();
    res.status(201).json({
      message: "Table booked successfully! Please wait for confirmation.",
      data: newBooking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. সব বুকিং দেখা (Admin Side)
// সব বুকিং দেখা
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ৩. বুকিং স্ট্যাটাস আপডেট করা (Admin Side - Optional but useful)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    );
    res
      .status(200)
      .json({ message: "Booking status updated!", data: updatedBooking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// সিঙ্গেল ডিলিট
exports.deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// বাল্ক ডিলিট (একসাথে অনেকগুলো)
exports.bulkDeleteBookings = async (req, res) => {
  try {
    const { ids } = req.body; // ফ্রন্টএন্ড থেকে আইডির অ্যারে আসবে
    await Booking.deleteMany({ _id: { $in: ids } });
    res.status(200).json({ message: "Selected bookings deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};