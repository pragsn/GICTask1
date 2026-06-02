const { isValidEmail, isValidMobileNumber } = require("../utils/validators");

function validatePatient(req, res, next) {

  const {
    fullName,
    dob,
    email,
    mobileNumber,
    glucose,
    haemoglobin,
    cholesterol,
  } = req.body;

  if (
    !fullName ||
    !dob ||
    !email ||
    !mobileNumber ||
    !glucose ||
    !haemoglobin ||
    !cholesterol
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      message: "Invalid email address",
    });
  }

  if (!isValidMobileNumber(mobileNumber)) {
    return res.status(400).json({
      message: "Invalid mobile number (10 digits required)",
    });
  }

  if (new Date(dob) > new Date()) {
    return res.status(400).json({
      message: "DOB cannot be future date",
    });
  }

  if (
    isNaN(glucose) ||
    isNaN(haemoglobin) ||
    isNaN(cholesterol)
  ) {
    return res.status(400).json({
      message: "Blood values must be numeric",
    });
  }

  next();
}

module.exports = validatePatient;