import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Dashboard from "../Dashboard";

function AppointmentC() {
  const [patientSearch, setPatientSearch] = useState("");
  const [doctor_id, setDoctor_Id] = useState("");
  const [departmentSearch, setDepartmentSearch] = useState("");
  const [appointment_date, setAppointment_Date] = useState("");
  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");

  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const api = `https://backend-hospital-managment-7.onrender.com/api/appointment`;
  const doctorApi = `https://backend-hospital-managment-7.onrender.com/api/role`;
  const patientApi = `https://backend-hospital-managment-7.onrender.com/api/patient`;
  const departmentApi = `https://backend-hospital-managment-7.onrender.com/api/department`;
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (id && patients.length && departments.length) {
      getOne();
    }
  }, [id, patients, departments]);

  const fetchData = async () => {
    try {
      const [doctorRes, patientRes, departmentRes] = await Promise.all([
        axios.get(doctorApi),
        axios.get(patientApi),
        axios.get(departmentApi),
      ]);
      setDoctors(doctorRes.data);
      setPatients(patientRes.data);
      setDepartments(departmentRes.data);
    } catch (error) {
      console.error("Fetching error", error);
    }
  };

  const getOne = async () => {
    try {
      const response = await axios.get(`${api}/${id}`);
      const a = response.data;
      const patient = patients.find((p) => p._id === a.patient_id);
      const department = departments.find((d) => d._id === a.department_id);

      setSelectedPatient(patient || null);
      setSelectedDepartment(department || null);
      setDoctor_Id(a.doctor_id || "");
      setAppointment_Date(a.appointment_date || "");
      setStatus(a.status || "");
      setReason(a.reason || "");
    } catch (error) {
      console.log("Error fetching appointment", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPatient || !doctor_id || !selectedDepartment) {
      alert("Please select patient, doctor, and department");
      return;
    }

    try {
      const data = {
        patient_id: selectedPatient._id,
        doctor_id,
        department_id: selectedDepartment._id,
        appointment_date,
        status,
        reason,
      };

      if (id) {
        // Edit
        await axios.put(`${api}/${id}`, data);
        console.log("Updated successfully");
      } else {
        // Create
        await axios.post(api, data);
        console.log("Created successfully");
      }

      navigate("/appointmentlistK");
    } catch (error) {
      console.error("Error submitting form", error);
    }
  };

  const deleteData = async () => {
    if (!id) return;
    try {
      await axios.delete(`${api}/${id}`);
      console.log("Deleted successfully");
      navigate("/appointmentlistK");
    } catch (error) {
      console.error("Error deleting data", error);
    }
  };

  const filteredPatients = patients.filter((p) =>
    `${p.firstName} ${p.lastName}`
      .toLowerCase()
      .includes(patientSearch.toLowerCase())
  );

  const filteredDepartments = departments.filter((d) =>
    d.name.toLowerCase().includes(departmentSearch.toLowerCase())
  );

  return (
    <>
      <Dashboard />
      <div className="container mt-5">
        <div className="card shadow-lg p-4 rounded">
          <h2 className="text-center text-primary mb-4">Appointment Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label">Search Patient</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Type to search patient..."
                  value={patientSearch}
                  onChange={(e) => setPatientSearch(e.target.value)}
                />
                <div className="list-group mt-1">
                  {filteredPatients.map((p) => (
                    <button
                      type="button"
                      key={p._id}
                      className={`list-group-item list-group-item-action ${
                        selectedPatient?._id === p._id ? "active" : ""
                      }`}
                      onClick={() => setSelectedPatient(p)}
                    >
                      {p.firstName} {p.lastName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-md-4">
                <label className="form-label">Select Doctor</label>
                <select
                  className="form-control"
                  value={doctor_id}
                  onChange={(e) => setDoctor_Id(e.target.value)}
                  required
                >
                  <option value="">-- Select Doctor --</option>
                  {doctors.map((doctor) => (
                    <option key={doctor._id} value={doctor._id}>
                      {doctor.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Search Department</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Type to search department..."
                  value={departmentSearch}
                  onChange={(e) => setDepartmentSearch(e.target.value)}
                />
                <div className="list-group mt-1">
                  {filteredDepartments.map((d) => (
                    <button
                      type="button"
                      key={d._id}
                      className={`list-group-item list-group-item-action ${
                        selectedDepartment?._id === d._id ? "active" : ""
                      }`}
                      onClick={() => setSelectedDepartment(d)}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Appointment Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={appointment_date}
                  onChange={(e) => setAppointment_Date(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Status</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Scheduled"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Reason for Appointment</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Describe the reason for appointment"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="d-flex justify-content-between mt-4">
              <button
                type="submit"
                className={`btn btn-${id ? "warning" : "success"} btn-lg`}
              >
                {id ? "Edit / Update" : "Submit"}
              </button>
              {id && (
                <button
                  type="button"
                  className="btn btn-danger btn-lg"
                  onClick={deleteData}
                >
                  Delete
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default AppointmentC;
