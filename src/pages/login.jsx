import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isValidEmail } from "../utils/validators";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [needsOtpVerification, setNeedsOtpVerification] = useState(false);
  const [otpMobileNumber, setOtpMobileNumber] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setNeedsOtpVerification(false);
    setOtpMobileNumber("");

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length === 0) {
      setError("Please enter your password.");
      return;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5001"}/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 403 && data?.requiresOTP && data?.mobileNumber) {
          setNeedsOtpVerification(true);
          setOtpMobileNumber(data.mobileNumber);
          setError(data.message || "Please verify your mobile number first.");
          return;
        }
        setError(data.message || "Unable to log in. Please try again.");
        return;
      }

      onLoginSuccess?.();
      setMessage("Login successful. Redirecting...");
      setTimeout(() => {
        navigate("/collect-data");
      }, 800);
    } catch (err) {
      setError("Unable to log in. Please try again later.");
      console.error(err);
    }
  };

  return (
    <div className="container py-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4">Login</h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
            {needsOtpVerification && (
              <div className="mt-3">
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={() =>
                    navigate("/signup", {
                      state: { mode: "verify-otp", mobileNumber: otpMobileNumber },
                    })
                  }
                >
                  Verify OTP
                </button>
              </div>
            )}
          </div>
        )}

        {message && (
          <div className="alert alert-success" role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <p>
            Not signed up yet? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;