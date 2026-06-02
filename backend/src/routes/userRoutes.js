const express = require("express");

const router = express.Router();

const {
  signup,
  login,
  verifyOTP,
  resendOTP,
  getUserProfile,
  getAllUsers,
} = require("../controllers/userController");

router.post("/signup", signup);

router.post("/login", login);

router.post("/verify-otp", verifyOTP);

router.post("/resend-otp", resendOTP);

// Get all users
router.get("/", getAllUsers);

// Get specific user by email
router.get("/profile/:email", getUserProfile);

// Helper message for /api/users/profile without email
router.get("/profile", (req, res) => {
  res.status(400).json({ 
    message: "Email is required",
    usage: "GET /api/users/profile/{email}",
    example: "GET /api/users/profile/user@example.com",
    alternative: "GET /api/users (to get all users)"
  });
});

module.exports = router;