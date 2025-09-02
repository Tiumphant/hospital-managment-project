import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PatientDashboard from "../PatientDashboard";

function AppointmentA() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const api = `https://backend-hospital-managment-7.onrender.com/api/appointment`;

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get(api);
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?"))
      return;

    try {
      await axios.delete(`${api}/${id}`);
      setAppointments((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error deleting appointment:", err);
    }
  };

  return (
    <>
      <PatientDashboard />
      <div
        className="container-fluid py-4 px-5"
        style={{ minHeight: "100vh", background: "#f8f9fa" }}
      >
        {/* Page Header */}
        <h1 className="text-center fw-bold text-primary mb-2">
          📅 Appointment List
        </h1>
        <p className="text-center text-muted mb-4">
          Manage and review all your scheduled appointments here
        </p>

        {loading ? (
          <p className="text-center text-secondary">Loading appointments...</p>
        ) : (
          <div className="table-responsive shadow-lg rounded bg-white p-3">
            <table className="table table-striped table-hover align-middle text-center">
              <thead className="table-primary">
                <tr>
                  <th>Patient Name</th>
                  <th>Doctor Name</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Reason</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-3">
                      No appointments found.
                    </td>
                  </tr>
                ) : (
                  appointments.map((item) => (
                    <tr key={item._id}>
                      <td>{item.patient_id?.name || "Not Assigned"}</td>
                      <td>{item.doctor_id?.name || "Not Assigned"}</td>
                      <td>{item.department_id?.name || "Not Assigned"}</td>
                      <td>
                        {item.appointment_date
                          ? new Date(item.appointment_date).toLocaleDateString()
                          : "Not Set"}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            item.status === "Approved"
                              ? "bg-success"
                              : item.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-secondary"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>{item.reason || "-"}</td>
                      <td>
                        <Link to={`/editappointment/${item._id}`}>
                          <button className="btn btn-sm btn-outline-primary me-2">
                            ✏️ Edit
                          </button>
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(item._id)}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default AppointmentA;
