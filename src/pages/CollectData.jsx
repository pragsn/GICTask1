import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PatientForm from "../components/PatientForm";
import { createPatient } from "../services/patientService";

function CollectData({ isAuthenticated }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [healthAlert, setHealthAlert] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (data) => {
    setError("");
    setSuccess("");
    setHealthAlert("");
    
    try {
      const response = await createPatient(data);

      setSuccess("Patient data saved successfully!");
      setHealthAlert(response.healthReport || "No alert available.");
      navigate("/patients");
    } catch (error) {
      setError(error.message || "Failed to save patient data. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">
        Collect Patient Data
      </h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success" role="alert">
          {success}
        </div>
      )}

      {healthAlert && (
        <div className="alert alert-warning" role="alert">
          <strong>AI Health Report:</strong> {healthAlert}
        </div>
      )}

      <PatientForm onSubmit={handleSubmit} />
    </div>
  );
}

export default CollectData;