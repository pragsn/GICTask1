// Strict email validation - RFC 5322 compliant (simplified)
function isValidEmail(email) {
  if (!email || typeof email !== "string") {
    return false;
  }

  const trimmedEmail = email.trim();

  // RFC 5322 simplified - practical validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(trimmedEmail)) {
    return false;
  }

  // Additional checks
  const [localPart, domain] = trimmedEmail.split("@");

  // Local part should be 1-64 characters
  if (!localPart || localPart.length > 64) {
    return false;
  }

  // Domain part should be 1-255 characters
  if (!domain || domain.length > 255) {
    return false;
  }

  // Domain should not start or end with hyphen or dot
  if (domain.startsWith(".") || domain.endsWith(".") || domain.startsWith("-") || domain.endsWith("-")) {
    return false;
  }

  // Check for valid domain format
  const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  
  if (!domainRegex.test(domain)) {
    return false;
  }

  // Local part should not have consecutive dots
  if (localPart.includes("..")) {
    return false;
  }

  return true;
}

// Mobile number validation (supports +91, 0, and 10-digit formats)
function isValidMobileNumber(mobile) {
  if (!mobile || typeof mobile !== "string") {
    return false;
  }

  const cleanedMobile = mobile.trim().replace(/\s/g, "");

  // Accept formats: +91XXXXXXXXXX, 0XXXXXXXXXX, XXXXXXXXXX (10 digits)
  const mobileRegex = /^(\+91|0)?[6-9]\d{9}$/;
  
  return mobileRegex.test(cleanedMobile);
}

// Normalize mobile number to remove special characters
function normalizeMobileNumber(mobile) {
  if (!mobile || typeof mobile !== "string") {
    return null;
  }

  let cleaned = mobile.trim().replace(/\s/g, "");
  
  // Remove +91 or leading 0
  if (cleaned.startsWith("+91")) {
    cleaned = cleaned.slice(3);
  } else if (cleaned.startsWith("0")) {
    cleaned = cleaned.slice(1);
  }

  return cleaned;
}

// Strong password validation
// Requirements: 8+ characters, 1 lowercase, 1 uppercase, 1 special character
function isValidPassword(password) {
  if (!password || typeof password !== "string") {
    return false;
  }

  // Check minimum length (8 characters)
  if (password.length < 8) {
    return false;
  }

  // Check for at least one lowercase letter
  if (!/[a-z]/.test(password)) {
    return false;
  }

  // Check for at least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    return false;
  }

  // Check for at least one special character
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return false;
  }

  return true;
}

// Get password requirement errors
function getPasswordErrors(password) {
  const errors = [];

  if (!password || password.length === 0) {
    return ["Password is required"];
  }

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter (a-z)");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter (A-Z)");
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push("Password must contain at least one special character (!@#$%^&*..etc)");
  }

  return errors;
}

function isValidFullName(fullName) {
  return typeof fullName === "string" && fullName.trim().length >= 3;
}

module.exports = {
  isValidEmail,
  isValidMobileNumber,
  normalizeMobileNumber,
  isValidFullName,
  isValidPassword,
  getPasswordErrors,
};
