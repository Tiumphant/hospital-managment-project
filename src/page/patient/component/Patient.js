import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../Patient.css";
import Dashboard from "../PatientDashboard";

function Patient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [assignedDoctor, setAssignedDoctor] = useState("");
  const [doctors, setDoctors] = useState([]);

  const { id } = useParams();
  const navigate = useNavigate();
  const patientApi =
    "https://backend-hospital-managment-7.onrender.com/api/patient";

  useEffect(() => {
    fetchDoctors();
    if (id) fetchPatient();
  }, [id]);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get(
        "https://backend-hospital-managment-7.onrender.com/api/role"
      );
      setDoctors(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  const fetchPatient = async () => {
    try {
      const response = await axios.get(`${patientApi}/${id}`);
      const data = response.data;
      setName(data.name);
      setEmail(data.email);
      setNumber(data.number);
      setAge(data.age);
      setGender(data.gender);
      setAddress(data.address);
      setAssignedDoctor(data.assignedDoctor);
    } catch (error) {
      console.error("Error fetching patient:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name,
        email,
        number,
        age,
        gender,
        address,
        assignedDoctor,
      };
      if (id) {
        await axios.put(`${patientApi}/${id}`, payload);
      } else {
        await axios.post(patientApi, payload);
      }
      navigate("/patientlistk");
    } catch (error) {
      console.error("Error saving patient:", error);
      alert("Something went wrong. Please check your input.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this patient?"))
      return;
    try {
      await axios.delete(`${patientApi}/${id}`);
      navigate("/patientA");
    } catch (error) {
      console.error("Error deleting patient:", error);
    }
  };

  return (
    <>
      <Dashboard />
      <div className="container mt-5">
        <div className="card shadow-lg p-4 rounded-4">
          <h2 className="text-center text-primary mb-4">
            {id ? "Update Patient" : "Patient Registration"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-4">
            <div className="row g-3">
              {/* Row 1: Name & Email */}
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Row 2: Phone Number & Age */}
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Phone Number"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>

              {/* Row 3: Gender & Assigned Doctor */}
              <div className="col-md-6">
                <select
                  className="form-control"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="col-md-6">
                <select
                  className="form-control"
                  value={assignedDoctor}
                  onChange={(e) => setAssignedDoctor(e.target.value)}
                >
                  <option value="">Select Assigned Doctor</option>
                  {doctors.map((doctor) => (
                    <option key={doctor._id} value={doctor._id}>
                      {doctor.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 4: Address */}
              <div className="col-12">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="d-flex justify-content-between mt-4">
              <button type="submit" className="btn btn-success btn-lg">
                {id ? "Update" : "Submit"}
              </button>
              {id && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn btn-danger btn-lg"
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

export default Patient;
