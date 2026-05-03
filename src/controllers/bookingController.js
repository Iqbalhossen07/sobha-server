const Booking = require("../models/Booking");
const nodemailer = require("nodemailer");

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

    // ১. Nodemailer Transporter সেটআপ
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "sobhaofficial00@gmail.com",
        pass: process.env.APP_PASS, // env থেকে পাসওয়ার্ড নিচ্ছে
      },
    });

    // 🎯 ইমেইল ডিজাইন (Lora Font & Premium Style)
    const emailHeader = `
      <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
      <style>
        body { font-family: 'Lora', serif; background-color: #0A0A0D; color: #FFEDD8; margin: 0; padding: 40px; }
        .container { max-width: 600px; margin: 0 auto; border: 1px solid #FFEDD830; padding: 40px; border-radius: 20px; }
        .logo { font-size: 32px; font-weight: bold; text-align: center; letter-spacing: 5px; text-transform: uppercase; margin-bottom: 30px; color: #FFEDD8; }
        .divider { height: 1px; background: linear-gradient(to right, transparent, #FFEDD8, transparent); margin: 25px 0; opacity: 0.3; }
        .details { font-size: 16px; line-height: 1.8; margin-bottom: 20px; }
        .footer { text-align: center; font-size: 12px; opacity: 0.5; margin-top: 40px; letter-spacing: 2px; }
        .highlight { color: #d4b996; font-weight: bold; }
      </style>
    `;

    // 📧 ইউজারের জন্য ইমেইল বডি
    const userMailOptions = {
      from: '"SoBha Restaurant" <sobhaofficial00@gmail.com>',
      to: email,
      subject: "Your Table Reservation at SoBha",
      html: `
        ${emailHeader}
        <div class="container">
          <div class="logo">SoBha</div>
          <div class="divider"></div>
          <p class="details">Dear <span class="highlight">${name}</span>,</p>
          <p class="details">Thank you for choosing SoBha. We have received your reservation request for <span class="highlight">${date}</span> for <span class="highlight">${persons} Person(s)</span>.</p>
          <p class="details">Our team will review the availability and send you a confirmation shortly. Please keep an eye on your inbox.</p>
          <div class="divider"></div>
          <p class="footer">STAY TUNED FOR AN UNFORGETTABLE DINING EXPERIENCE.</p>
        </div>
      `,
    };

    // 📧 এডমিনের জন্য ইমেইল বডি
    const adminMailOptions = {
      from: '"SoBha Booking System" <sobhaofficial00@gmail.com>',
      to: "sobhaofficial00@gmail.com", // এডমিন ইমেইল
      subject: "New Table Booking Alert - SoBha",
      html: `
        ${emailHeader}
        <div class="container">
          <div class="logo">New Booking</div>
          <div class="divider"></div>
          <div class="details">
            <strong>Guest Name:</strong> ${name}<br>
            <strong>Email:</strong> ${email}<br>
            <strong>Phone:</strong> ${phone}<br>
            <strong>Date:</strong> ${date}<br>
            <strong>Total Guests:</strong> ${persons}<br>
            <strong>Special Note:</strong> ${notes || "None"}
          </div>
          <div class="divider"></div>
          <p class="footer">ACTION REQUIRED: PLEASE CONFIRM THIS BOOKING FROM ADMIN PANEL.</p>
        </div>
      `,
    };

    // ইমেইলগুলো পাঠিয়ে দেওয়া
    await transporter.sendMail(userMailOptions);
    await transporter.sendMail(adminMailOptions);

    res.status(201).json({
      message: "Table booked successfully! Please wait for confirmation email.",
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