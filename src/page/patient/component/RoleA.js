import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "../PatientDashboard";

function RoleA() {
  const [doctors, setDoctors] = useState([]);
  const urlapi = "https://backend-hospital-managment-7.onrender.com/api/role";

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Fetch doctors
  const fetchDoctors = async () => {
    try {
      const res = await axios.get(urlapi);
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };

  return (
    <div className="container-fluid">
      <Dashboard />
      <h2 className="text-center">Doctors List</h2>
      <div className="container mt-4">
        <div className="row">
          {doctors.length === 0 && (
            <div className="col-12 text-center text-muted">
              No doctors found.
            </div>
          )}

          {doctors.map((doctor) => (
            <div key={doctor._id} className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <img
                  src={
                    doctor.image
                      ? `http://localhost:8000${doctor.image}`
                      : "https://via.placeholder.com/150"
                  }
                  className="card-img-top"
                  alt={doctor.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{doctor.name}</h5>
                  <p className="card-text">
                    <strong>Email:</strong> {doctor.email || "N/A"} <br />
                    <strong>Description:</strong>{" "}
                    {doctor.description || "No description"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RoleA;
