import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  isValidEmail,
  isValidPassword,
  getPasswordErrors,
  isValidMobileNumber,
} from "../utils/validators";

function Signup() {
  const location = useLocation();
  const prefillMode = location?.state?.mode;
  const prefillMobile = location?.state?.mobileNumber;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState(prefillMobile || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [showOTPInput, setShowOTPInput] = useState(
    prefillMode === "verify-otp" && Boolean(prefillMobile)
  );

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

  const handleSignup = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (fullName.trim().length < 3) {
      setError("Please enter a valid full name.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isValidMobileNumber(mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!isValidPassword(password)) {
      setError(getPasswordErrors(password).join("\n"));
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_URL}/api/users/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          mobileNumber,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to sign up. Please try again.");
        return;
      }

      setMessage("OTP sent successfully. Check backend terminal for OTP.");
      setShowOTPInput(true);
    } catch (err) {
      console.error("Signup error:", err);
      setError("Cannot connect to server. Make sure backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setIsLoading(true);

      const response = await fetch(`${API_URL}/api/users/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobileNumber,
          otp,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid OTP.");
        return;
      }

      setMessage("Account verified successfully. Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      console.error("OTP verification error:", err);
      setError("Unable to verify OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setError("");
    setMessage("");

    try {
      setIsLoading(true);

      const response = await fetch(`${API_URL}/api/users/resend-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mobileNumber }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to resend OTP.");
        return;
      }

      setMessage("OTP resent successfully. Check backend terminal.");
    } catch (err) {
      console.error("Resend OTP error:", err);
      setError("Unable to resend OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4">Create Account</h2>

        {error && (
          <div className="alert alert-danger">
            {error.includes("\n") ? (
              <ul className="mb-0">
                {error.split("\n").map((err, index) => (
                  <li key={index}>{err}</li>
                ))}
              </ul>
            ) : (
              error
            )}
          </div>
        )}

        {message && <div className="alert alert-success">{message}</div>}

        {!showOTPInput ? (
          <form onSubmit={handleSignup}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={isLoading}
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />

            <input
              type="tel"
              className="form-control mb-3"
              placeholder="Mobile Number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              disabled={isLoading}
            />

            <input
              type="password"
              className="form-control mb-2"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />

            <small className="d-block mb-3 text-muted">
              Password must contain 8+ characters, lowercase, uppercase, and
              special character.
            </small>

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading}
            />

            <button className="btn btn-success w-100" disabled={isLoading}>
              {isLoading ? "Sending OTP..." : "Sign Up"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP}>
            <div className="alert alert-info">
              OTP sent to {mobileNumber}. Check your backend terminal.
            </div>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              maxLength="6"
              disabled={isLoading}
            />

            <button className="btn btn-success w-100 mb-2" disabled={isLoading}>
              {isLoading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              onClick={handleResendOTP}
              disabled={isLoading}
            >
              Resend OTP
            </button>
          </form>
        )}

        <p className="mt-3 text-center">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;