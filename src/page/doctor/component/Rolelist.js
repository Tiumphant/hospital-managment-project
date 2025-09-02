import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import DoctorDashboard from "../DoctorDashboard";

function Rolelist() {
  const [doctors, setDoctors] = useState([]);
  const urlapi = `https://backend-hospital-managment-7.onrender.com/api/role`;

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get(urlapi);
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      await axios.delete(`${urlapi}/${id}`);
      alert("Doctor deleted successfully");
      fetchDoctors();
    } catch (err) {
      console.error("Error deleting doctor:", err);
      alert("Failed to delete doctor");
    }
  };

  return (
    <div className="container-fluid">
      <DoctorDashboard />
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3"></div>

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
                    <strong>Email:</strong> {doctor.email} <br />
                    <strong>Description:</strong> {doctor.description}
                  </p>
                  {/* <div className="d-flex gap-2">
                    <Link
                      to={`/roleC/${doctor._id}`}
                      className="btn btn-sm btn-warning"
                    >
                      Edit
                    </Link> */}
                  {/* <button
                      onClick={() => deleteDoctor(doctor._id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Rolelist;
