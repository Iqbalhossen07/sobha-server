const ContactInfo = require("../models/ContactInfo");

// ১. কন্টাক্ট ইনফো আপডেট করা (Update Only)
exports.updateContactInfo = async (req, res) => {
  try {
    const { email, phone, address } = req.body;

    // ডাটাবেসে শুধু একটি ডকুমেন্টই থাকবে, তাই আমরা {} দিয়ে সার্চ করছি
    const updatedInfo = await ContactInfo.findOneAndUpdate(
      {},
      { email, phone, address },
      { new: true, upsert: true }, // upsert: true মানে না থাকলে তৈরি করো, থাকলে আপডেট করো
    );

    res.status(200).json({
      message: "Contact information updated successfully!",
      data: updatedInfo,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ২. কন্টাক্ট ইনফো দেখা (Get)
exports.getContactInfo = async (req, res) => {
  try {
    const info = await ContactInfo.findOne();
    if (!info)
      return res.status(404).json({ message: "No contact info found" });
    res.status(200).json(info);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
