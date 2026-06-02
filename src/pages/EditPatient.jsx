import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PatientForm from "../components/PatientForm";
import { getPatientById, updatePatient } from "../services/patientService";

function EditPatient() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [healthAlert, setHealthAlert] = useState("");

  useEffect(() => {
    const loadPatient = async () => {
      try {
        const data = await getPatientById(id);
        setPatient(data);
      } catch (err) {
        setError(err.message || "Unable to load patient details.");
      }
    };

    loadPatient();
  }, [id]);

  const handleSubmit = async (formData) => {
    setError("");
    setSuccess("");
    setHealthAlert("");

    try {
      const data = await updatePatient(id, formData);
      setSuccess("Patient updated successfully.");
      setHealthAlert(data.healthReport || "No AI report generated.");
      setPatient({ ...formData, remarks: data.healthReport });
    } catch (err) {
      setError(err.message || "Unable to save patient update.");
    }
  };

  if (!patient) {
    return (
      <div className="container py-5">
        <h2>Edit Patient #{id}</h2>
        <p>Loading patient details...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2>Edit Patient #{id}</h2>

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

      <PatientForm
        onSubmit={handleSubmit}
        initialData={patient}
      />

      <button
        className="btn btn-secondary mt-3"
        onClick={() => navigate("/patients")}
      >
        Back to Patients
      </button>
    </div>
  );
}

export default EditPatient;
