import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Registration() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    contactNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "patient",
    details: {},
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  const api = `https://backend-hospital-managment-7.onrender.com/api/registration`;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleDetailsChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, details: { ...form.details, [name]: value } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        age: form.age,
        gender: form.gender,
        contactNumber: form.contactNumber,
        email: form.email,
        password: form.password,
        role: form.role,
        details: form.details,
      };

      if (id) {
        await axios.put(`${api}/${id}`, payload);
        setSuccess(" User updated successfully!");
      } else {
        await axios.post(api, payload);
        setSuccess(" Registration successful!");
      }

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred.");
    }
  };

  return (
    <div className="registration d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="card shadow-lg p-5 rounded-4 w-100"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="text-center mb-4">{id ? "Update User" : "Register"}</h2>

        {error && <p className="text-danger text-center">{error}</p>}
        {success && <p className="text-success text-center">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                type="text"
                name="firstName"
                className="form-control"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <input
                type="text"
                name="lastName"
                className="form-control"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Email"
            value={form.email}
            onChange={handleInputChange}
            required
          />
          <input
            type="text"
            name="contactNumber"
            className="form-control mb-3"
            placeholder="Phone Number"
            value={form.contactNumber}
            onChange={handleInputChange}
            required
          />
          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                type="number"
                name="age"
                className="form-control"
                placeholder="Age"
                value={form.age}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <select
                name="gender"
                className="form-control"
                value={form.gender}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Password"
            value={form.password}
            onChange={handleInputChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            className="form-control mb-3"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleInputChange}
            required
          />

          <select
            name="role"
            className="form-control mb-3"
            value={form.role}
            onChange={handleInputChange}
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          {form.role === "patient" && (
            <input
              type="text"
              name="diagnosis"
              className="form-control mb-3"
              placeholder="Enter Diagnosis"
              onChange={handleDetailsChange}
            />
          )}

          {form.role === "doctor" && (
            <>
              <input
                type="text"
                name="specialization"
                className="form-control mb-3"
                placeholder="Enter Specialization"
                onChange={handleDetailsChange}
              />
              <input
                type="number"
                name="experience"
                className="form-control mb-3"
                placeholder="Enter Experience (Years)"
                onChange={handleDetailsChange}
              />
            </>
          )}

          {form.role === "admin" && (
            <input
              type="text"
              name="uniqueIdentity"
              className="form-control mb-3"
              placeholder="Enter Unique Identity"
              onChange={handleDetailsChange}
            />
          )}

          <button type="submit" className="btn btn-primary w-100 rounded-pill">
            {id ? "Update" : "Register"}
          </button>

          <p className="mt-3 text-center">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Registration;
