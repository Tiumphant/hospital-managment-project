import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function DoctorLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      const response = await axios.post(
        "https://backend-hospital-managment-7.onrender.com/api/login",
        { email, password }
      );

      const data = response.data;

      // Save token & doctor info after successful login
      localStorage.setItem("doctorToken", data.token);
      localStorage.setItem("doctorInfo", JSON.stringify(data.doctor));

      // Redirect to Doctor Dashboard
      navigate("/doctorDashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid credentials. Please try again."
      );
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
      }}
    >
      <div
        className="card shadow-lg p-4 rounded-4"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <h2 className="text-center mb-4 text-primary">Doctor Login</h2>
        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control rounded-pill px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control rounded-pill px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-bold"
            style={{
              borderRadius: "50px",
              background: "#2575fc",
              border: "none",
            }}
          >
            Login
          </button>

          {/* <Link to="/roleD" className="text-warning fw-semibold">
              Register here
            </Link> */}
        </form>
      </div>
    </div>
  );
}

export default DoctorLogin;
