const express = require("express");

const router = express.Router();

const validatePatient =
  require("../middleware/validationMiddleware");

const {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} = require(
  "../controllers/patientController"
);

router.get("/", getPatients);
router.get("/:id", getPatientById);

router.post(
  "/",
  validatePatient,
  createPatient
);

router.put(
  "/:id",
  validatePatient,
  updatePatient
);

router.delete(
  "/:id",
  deletePatient
);

module.exports = router;