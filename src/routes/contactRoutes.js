const express = require("express");
const router = express.Router();
const {
  updateContactInfo,
  getContactInfo,
} = require("../controllers/contactController");

// এখানে শুধু GET আর PUT (Update) রাউট থাকবে
router.get("/", getContactInfo);
router.put("/update", updateContactInfo);

module.exports = router;
