const bcrypt = require("bcryptjs");
const connectDB = require("../config/database");
const {
  isValidEmail,
  isValidMobileNumber,
  normalizeMobileNumber,
  isValidFullName,
  isValidPassword,
  getPasswordErrors,
} = require("../utils/validators");

const otpService = require("../services/otpService");
const smsService = require("../services/smsService");

exports.signup = async (req, res) => {
  try {
    const { fullName, email, mobileNumber, password } = req.body;

    if (!fullName || !email || !mobileNumber || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (!isValidFullName(fullName)) {
      return res.status(400).json({ message: "Please enter a valid full name." });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    if (!isValidMobileNumber(mobileNumber)) {
      return res.status(400).json({ message: "Please enter a valid mobile number." });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({
        message: "Password does not meet requirements.",
        errors: getPasswordErrors(password),
      });
    }

    const db = await connectDB();
    const cleanEmail = email.toLowerCase().trim();
    const cleanMobile = normalizeMobileNumber(mobileNumber);

    const existingUser = await db.get(
      "SELECT id, isVerified FROM users WHERE email = ? OR mobileNumber = ?",
      [cleanEmail, cleanMobile]
    );

    if (existingUser && existingUser.isVerified) {
      return res.status(409).json({
        message: "Email or mobile number is already registered.",
      });
    }

    if (existingUser && !existingUser.isVerified) {
      const otp = otpService.generateOTP();
      otpService.storeOTP(cleanMobile, otp);
      await smsService.sendOTP(cleanMobile, otp);

      return res.status(200).json({
        message: "Account already exists but is not verified. OTP resent.",
        mobileNumber: cleanMobile,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.run(
      `INSERT INTO users 
       (fullName, email, mobileNumber, password, isVerified)
       VALUES (?, ?, ?, ?, 0)`,
      [fullName.trim(), cleanEmail, cleanMobile, hashedPassword]
    );

    const otp = otpService.generateOTP();
    otpService.storeOTP(cleanMobile, otp);
    await smsService.sendOTP(cleanMobile, otp);

    return res.status(201).json({
      message: "Account created. OTP sent to your mobile number.",
      mobileNumber: cleanMobile,
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      message: "Unable to create account. Please try again.",
    });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { mobileNumber, otp } = req.body;

    if (!mobileNumber || !otp) {
      return res.status(400).json({
        message: "Mobile number and OTP are required.",
      });
    }

    const cleanMobile = normalizeMobileNumber(mobileNumber);
    const result = otpService.verifyOTP(cleanMobile, otp);

    if (!result.valid) {
      return res.status(400).json({ message: result.message });
    }

    const db = await connectDB();

    const user = await db.get(
      "SELECT id FROM users WHERE mobileNumber = ?",
      [cleanMobile]
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found. Please sign up again.",
      });
    }

    await db.run(
      "UPDATE users SET isVerified = 1 WHERE mobileNumber = ?",
      [cleanMobile]
    );

    return res.json({
      message: "OTP verified successfully. Account is now active.",
    });
  } catch (error) {
    console.error("OTP verification error:", error);
    return res.status(500).json({
      message: "Unable to verify OTP. Please try again.",
    });
  }
};

exports.resendOTP = async (req, res) => {
  try {
    const { mobileNumber } = req.body;

    if (!mobileNumber) {
      return res.status(400).json({
        message: "Mobile number is required.",
      });
    }

    if (!isValidMobileNumber(mobileNumber)) {
      return res.status(400).json({
        message: "Invalid mobile number.",
      });
    }

    const cleanMobile = normalizeMobileNumber(mobileNumber);
    const db = await connectDB();

    const user = await db.get(
      "SELECT id, isVerified FROM users WHERE mobileNumber = ?",
      [cleanMobile]
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: "User is already verified.",
      });
    }

    const otp = otpService.generateOTP();
    otpService.storeOTP(cleanMobile, otp);
    await smsService.sendOTP(cleanMobile, otp);

    return res.json({
      message: "OTP sent successfully.",
    });
  } catch (error) {
    console.error("Resend OTP error:", error);
    return res.status(500).json({
      message: "Unable to resend OTP. Please try again.",
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!isValidEmail(email) || !password) {
      return res.status(400).json({
        message: "Please enter a valid email and password.",
      });
    }

    const db = await connectDB();
    const cleanEmail = email.toLowerCase().trim();

    const user = await db.get(
      `SELECT id,
              fullName,
              email,
              mobileNumber,
              password,
              isVerified,
              createdAt
       FROM users
       WHERE email = ?`,
      [cleanEmail]
    );

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your mobile number first.",
        mobileNumber: user.mobileNumber,
        requiresOTP: true,
      });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    return res.json({
      message: "Login successful.",
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        mobileNumber: user.mobileNumber,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Unable to log in. Please try again.",
    });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const { email } = req.params;

    if (!isValidEmail(email)) {
      return res.status(400).json({
        message: "Invalid email address.",
      });
    }

    const db = await connectDB();

    const user = await db.get(
      `SELECT id,
              fullName,
              email,
              mobileNumber,
              isVerified,
              createdAt
       FROM users
       WHERE email = ?`,
      [email.toLowerCase().trim()]
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.json(user);
  } catch (error) {
    console.error("Get user error:", error);
    return res.status(500).json({
      message: "Unable to fetch user details.",
    });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const db = await connectDB();

    const users = await db.all(
      `SELECT id,
              fullName,
              email,
              mobileNumber,
              isVerified,
              createdAt
       FROM users
       ORDER BY createdAt DESC`
    );

    return res.json(users);
  } catch (error) {
    console.error("Get all users error:", error);
    return res.status(500).json({
      message: "Unable to fetch users.",
    });
  }
};