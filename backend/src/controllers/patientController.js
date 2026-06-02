const connectDB =
  require("../config/database");

const {
  generateRemarks,
} = require("../services/aiService");

const smsService = require("../services/smsService");

exports.createPatient = async (
  req,
  res
) => {

  try {
    const db = await connectDB();

    const {
      fullName,
      dob,
      email,
      mobileNumber,
      glucose,
      haemoglobin,
      cholesterol,
    } = req.body;

    const remarks =
      await generateRemarks(
        glucose,
        haemoglobin,
        cholesterol
      );

    const result = await db.run(
      `
    INSERT INTO patients
    (
      fullName,
      dob,
      email,
      mobileNumber,
      glucose,
      haemoglobin,
      cholesterol,
      remarks
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
      [
        fullName,
        dob,
        email,
        mobileNumber,
        glucose,
        haemoglobin,
        cholesterol,
        remarks,
      ]
    );

    // Send health report via SMS
    await smsService.sendHealthReport(mobileNumber, {
      fullName,
      glucose,
      haemoglobin,
      cholesterol,
      remarks,
    });

    res.status(201).json({
      id: result.lastID,
      healthReport: remarks,
      message: "Patient record created and health report sent to mobile number.",
    });
  } catch (error) {
    console.error("Patient Creation Error:", error);
    res.status(500).json({
      message: "Failed to save patient data. Please try again.",
    });
  }
};


exports.getPatients = async (
  req,
  res
) => {

  const db = await connectDB();

  const patients =
    await db.all(
      "SELECT * FROM patients ORDER BY id DESC"
    );

  res.json(patients);
};

exports.getPatientById = async (
  req,
  res
) => {

  const db = await connectDB();
  const { id } = req.params;

  const patient = await db.get(
    "SELECT * FROM patients WHERE id = ?",
    [id]
  );

  if (!patient) {
    return res.status(404).json({
      message: "Patient not found",
    });
  }

  res.json(patient);
};

exports.updatePatient = async (
  req,
  res
) => {
  try {
    const db = await connectDB();
    const { id } = req.params;

    const {
      fullName,
      dob,
      email,
      mobileNumber,
      glucose,
      haemoglobin,
      cholesterol,
    } = req.body;

    const remarks =
      await generateRemarks(
        glucose,
        haemoglobin,
        cholesterol
      );

    await db.run(
      `
      UPDATE patients
      SET
      fullName=?,
      dob=?,
      email=?,
      mobileNumber=?,
      glucose=?,
      haemoglobin=?,
      cholesterol=?,
      remarks=?
      WHERE id=?
      `,
      [
        fullName,
        dob,
        email,
        mobileNumber,
        glucose,
        haemoglobin,
        cholesterol,
        remarks,
        id,
      ]
    );

    // Send updated health report via SMS
    await smsService.sendHealthReport(mobileNumber, {
      fullName,
      glucose,
      haemoglobin,
      cholesterol,
      remarks,
    });

    res.json({
      message: "Patient updated and health report sent to mobile number.",
      healthReport: remarks,
    });
  } catch (error) {
    console.error("Patient update error:", error);
    res.status(500).json({
      message: "Unable to update patient data. Please try again.",
    });
  }
};

exports.deletePatient = async (
  req,
  res
) => {

  const db = await connectDB();

  const { id } = req.params;

  await db.run(
    "DELETE FROM patients WHERE id=?",
    [id]
  );

  res.json({
    message: "Patient deleted",
  });
};