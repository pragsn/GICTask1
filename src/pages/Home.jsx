import { Link } from "react-router-dom";
import "../styles/Home.css";
import heroImage from "../assets/healthcare.jpg";

function Home({ isAuthenticated }) {
  return (
    <div className="home-container">
      <div className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <h1 className="display-5 fw-bold mb-3">
              Health Predictor System
            </h1>

            <p className="lead mb-4">
              Manage patient health records and generate AI-powered health predictions.
            </p>

            <div className="d-flex gap-2 justify-content-center justify-content-lg-start flex-wrap">
              <Link
                to={isAuthenticated ? "/collect-data" : "/login"}
                className="btn btn-primary btn-lg"
              >
                Get Started
              </Link>

              <Link
                to="/patients"
                className="btn btn-outline-primary btn-lg"
              >
                View Patient Records
              </Link>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="home-hero-card shadow-sm">
              <img
                src={heroImage}
                alt="Healthcare"
                className="home-hero-image"
              />
            </div>
          </div>
        </div>

        <div className="row g-3 mt-4">
          <div className="col-12 col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-semibold">Collect Data</h5>
                <p className="card-text mb-0">
                  Quickly record key health metrics for each patient.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-semibold">AI Health Report</h5>
                <p className="card-text mb-0">
                  Generate readable health insights based on submitted data.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-semibold">Manage Records</h5>
                <p className="card-text mb-0">
                  Edit and delete patient entries from a responsive records table.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;