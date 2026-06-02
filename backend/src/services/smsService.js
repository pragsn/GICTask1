class SMSService {
  async sendOTP(mobileNumber, otp) {
    console.log(`[SMS] OTP sent to ${mobileNumber}: ${otp}`);
    return { success: true, message: "OTP sent successfully." };
  }

  async sendHealthReport(mobileNumber, reportData) {
    const message = this.formatHealthReport(reportData);
    console.log(`[SMS] Health Report sent to ${mobileNumber}:\n${message}`);
    return { success: true, message: "Health report sent successfully." };
  }

  formatHealthReport(reportData) {
    const { fullName, glucose, haemoglobin, cholesterol, remarks } = reportData;

    return `Health Report for ${fullName}:
Glucose: ${glucose} mg/dl
Haemoglobin: ${haemoglobin} g/dl
Cholesterol: ${cholesterol} mg/dl
Report: ${remarks || "Awaiting analysis"}
Powered by Health Predictor`;
  }
}

module.exports = new SMSService();