const express = require("express");
const cors = require("cors");

const patientRoutes = require("./routes/patientRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Health Predictor API Running");
});

// Helpful routes for common mistakes
app.get("/api/signup", (req, res) => {
  res.status(404).json({ 
    message: "Use POST /api/users/signup for signup",
    correct_endpoint: "POST /api/users/signup"
  });
});

app.get("/api/login", (req, res) => {
  res.status(404).json({ 
    message: "Use POST /api/users/login for login",
    correct_endpoint: "POST /api/users/login"
  });
});

app.use(
  "/api/users",
  userRoutes
);

app.use("/api/patients", patientRoutes);

module.exports = app;