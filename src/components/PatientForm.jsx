import { useState } from "react";
import { isValidEmail, isValidMobileNumber } from "../utils/validators";

function PatientForm({ onSubmit, initialData = {} }) {
  const [formData, setFormData] = useState({
    fullName: initialData.fullName || "",
    dob: initialData.dob || "",
    email: initialData.email || "",
    mobileNumber: initialData.mobileNumber || "",
    glucose: initialData.glucose || "",
    haemoglobin: initialData.haemoglobin || "",
    cholesterol: initialData.cholesterol || "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!isValidEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isValidMobileNumber(formData.mobileNumber)) {
      setError("Please enter a valid mobile number (10 digits).");
      return;
    }

    const dobDate = new Date(formData.dob);
    if (dobDate > new Date()) {
      setError("Date of birth cannot be a future date.");
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          className="form-control"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          className="form-control"
          value={formData.dob}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          required
        />
      </div>

      <div className="mb-3">
        <label>Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label>Mobile Number</label>
        <input
          type="tel"
          name="mobileNumber"
          className="form-control"
          placeholder="10-digit mobile number"
          value={formData.mobileNumber}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label>Glucose</label>
        <input
          type="number"
          name="glucose"
          className="form-control"
          value={formData.glucose}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label>Haemoglobin</label>
        <input
          type="number"
          name="haemoglobin"
          className="form-control"
          value={formData.haemoglobin}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label>Cholesterol</label>
        <input
          type="number"
          name="cholesterol"
          className="form-control"
          value={formData.cholesterol}
          onChange={handleChange}
          required
        />
      </div>

      <button
        className="btn btn-success w-100"
        type="submit"
      >
        Submit
      </button>

    </form>
  );
}

export default PatientForm;