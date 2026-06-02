const API_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5001"}/api/patients`;

export const getPatients = async () => {

  const response =
    await fetch(API_URL);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load patient records.");
  }

  return data;
};

export const createPatient = async (
  patient
) => {

  const response =
    await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(patient),
    });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save patient data");
  }

  return {
    ...data,
    healthReport: data.healthReport || data.remarks,
  };
};

export const getPatientById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load patient details.");
  }

  return data;
};

export const updatePatient = async (
  id,
  patient
) => {

  const response =
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(patient),
    });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update patient data.");
  }

  return {
    ...data,
    healthReport: data.healthReport || data.remarks,
  };
};

export const deletePatient = async (
  id
) => {

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};