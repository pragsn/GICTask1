import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CollectData from "./pages/CollectData";
import PatientRecords from "./pages/PatientRecords";
import EditPatient from "./pages/EditPatient";
import NotFound from "./pages/NotFound";
import Login from "./pages/login";
import Signup from "./pages/signup";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("isAuthenticated") === "true"
  );

  const handleLoginSuccess = () => {
    localStorage.setItem("isAuthenticated", "true");
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
        />

        <main className="content">
          <Routes>
            <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />
              <Route path="/collect-data" element={<CollectData isAuthenticated={isAuthenticated} />} />
            <Route
              path="/patients"
              element={
                isAuthenticated ? (
                  <PatientRecords />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/edit/:id"
              element={
                isAuthenticated ? (
                  <EditPatient />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
            <Route
              path="/login"
              element={
                isAuthenticated ? (
                  <Navigate to="/collect-data" replace />
                ) : (
                  <Login onLoginSuccess={handleLoginSuccess} />
                )
              }
            />
            <Route
              path="/signup"
              element={
                isAuthenticated ? (
                  <Navigate to="/collect-data" replace />
                ) : (
                  <Signup />
                )
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;