import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          <span className="d-inline-flex align-items-center gap-2">
            <img
              src={logo}
              alt="Gokul Infocare logo"
              width="28"
              height="28"
              style={{ borderRadius: 6, objectFit: "cover" }}
            />
            <span>Gokul Infocare</span>
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          {/* Left Menu */}
          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/collect-data"
              >
                Collect Data
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/patients"
              >
                Patient Records
              </Link>
            </li>

          </ul>

          {/* Right Menu */}
          <div className="d-flex gap-2 align-items-center">
            {isAuthenticated ? (
              <>
                <span className="navbar-text text-light">
                  Logged in
                </span>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-light"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="btn btn-light"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;