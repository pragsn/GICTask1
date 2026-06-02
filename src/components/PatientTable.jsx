import { Link } from "react-router-dom";

function PatientTable({
  patients,
  onDelete,
}) {
  return (
    <div className="table-responsive patient-table-wrap">

      <table className="table table-bordered table-striped patient-table">

        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Glucose</th>
            <th>Haemoglobin</th>
            <th>Cholesterol</th>
            <th>Remarks</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {patients.map((patient) => (
            <tr key={patient.id}>
              <td data-label="Name">{patient.fullName}</td>
              <td data-label="Email">{patient.email}</td>
              <td data-label="Glucose">{patient.glucose}</td>
              <td data-label="Haemoglobin">{patient.haemoglobin}</td>
              <td data-label="Cholesterol">{patient.cholesterol}</td>
              <td data-label="Remarks">{patient.remarks}</td>

              <td data-label="Actions">

                <Link
                  to={`/edit/${patient.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    onDelete(patient.id)
                  }
                >
                  Delete
                </button>

              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default PatientTable;