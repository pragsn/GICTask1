class OTPService {
  constructor() {
    this.otpStore = new Map();
  }

  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  storeOTP(mobileNumber, otp) {
    const expiresAt = Date.now() + 5 * 60 * 1000;
    this.otpStore.set(mobileNumber, {
      otp,
      expiresAt,
      attempts: 0,
    });
  }

  verifyOTP(mobileNumber, enteredOTP) {
    const otpData = this.otpStore.get(mobileNumber);

    if (!otpData) {
      return { valid: false, message: "OTP not found or expired." };
    }

    if (Date.now() > otpData.expiresAt) {
      this.otpStore.delete(mobileNumber);
      return { valid: false, message: "OTP has expired. Please request a new one." };
    }

    if (otpData.attempts >= 3) {
      this.otpStore.delete(mobileNumber);
      return { valid: false, message: "Maximum OTP verification attempts exceeded." };
    }

    if (otpData.otp !== enteredOTP) {
      otpData.attempts += 1;
      return { valid: false, message: "Invalid OTP. Please try again." };
    }

    this.otpStore.delete(mobileNumber);
    return { valid: true, message: "OTP verified successfully." };
  }
}

module.exports = new OTPService();