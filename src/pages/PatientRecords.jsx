import { useEffect, useState } from "react";

import PatientTable from "../components/PatientTable";

import {
  getPatients,
  deletePatient,
} from "../services/patientService";

function PatientRecords() {

  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  const handleDelete = async (id) => {

    await deletePatient(id);

    loadPatients();
  };

  return (
    <div className="container py-5">

      <h2 className="mb-4">
        Patient Records
      </h2>

      <PatientTable
        patients={patients}
        onDelete={handleDelete}
      />

    </div>
  );
}

export default PatientRecords;