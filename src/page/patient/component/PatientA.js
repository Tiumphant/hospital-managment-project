import React, { useEffect, useState } from "react";
import "../../../Patient.css";
import axios from "axios";
import PatientDashboard from "../PatientDashboard";

function PatientA() {
  const [data, setData] = useState([]);
  const [searchItem, setSearchItem] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  // 🟢 Logged-in user info
  const user = JSON.parse(localStorage.getItem("user"));
  const userEmail = user?.email;

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(
          "https://backend-hospital-managment-7.onrender.com/api/patient"
        );

        // 🟢 Only show patients created by logged-in user
        const myPatients = response.data.filter(
          (patient) => patient.registeredBy === userEmail
        );

        setData(myPatients);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, [userEmail]);

  useEffect(() => {
    const filteredItems = data.filter((p) =>
      p.name.toLowerCase().includes(searchItem.toLowerCase())
    );
    setFilteredUsers(filteredItems);
  }, [searchItem, data]);

  const handleInputChange = (e) => {
    setSearchItem(e.target.value);
  };

  return (
    <>
      <PatientDashboard />
      <h1 className="text-center">My Registered Patients</h1>

      <div className="mb-3 text-center">
        <input
          type="text"
          value={searchItem}
          onChange={handleInputChange}
          placeholder="🔍 Search patients by name"
          className="form-control w-50 mx-auto"
        />
      </div>

      <table className="table table-bordered shadow text-center">
        <thead className="table-primary">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Number</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Address</th>
            <th>Assigned Doctor</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.number}</td>
                <td>{item.age}</td>
                <td>{item.gender}</td>
                <td>{item.address}</td>
                <td>{item.assignedDoctor?.name || "Not Assigned"}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No patients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

export default PatientA;
