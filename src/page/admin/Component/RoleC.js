import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Dashboard from "../Dashboard";
import "bootstrap/dist/css/bootstrap.min.css";

function RoleC() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [isEmpty, setIsEmpty] = useState(false);

  const urlapi = `https://backend-hospital-managment-7.onrender.com/api/role`;
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) fetchDoctor(id);
  }, [id]);

  const fetchDoctor = async (id) => {
    try {
      const response = await axios.get(`${urlapi}/${id}`);
      if (response.status === 200) {
        setFormData({
          name: response.data.name,
          email: response.data.email,
          password: "",
          description: response.data.description,
        });
      }
    } catch (error) {
      console.error(
        "Error fetching doctor:",
        error.response?.data || error.message
      );
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleImageChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsEmpty(true);

    const { name, email, password } = formData;
    if (!name || !email || (!password && !id)) return;

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    if (formData.password) data.append("password", formData.password);
    data.append("description", formData.description);
    if (image) data.append("image", image);

    try {
      if (id) {
        await axios.put(`${urlapi}/${id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post(urlapi, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      navigate("/rolelistK");
    } catch (err) {
      console.error(
        "Error submitting doctor form:",
        err.response?.data || err.message
      );
    }
  };

  return (
    <>
      <Dashboard />
      <div className="container mt-5">
        <div className="card shadow-lg p-4">
          <h2 className="text-center text-primary mb-4">
            {id ? "Update Doctor" : "Add Doctor"}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  placeholder="Enter Name"
                  onChange={handleChange}
                />
                {isEmpty && !formData.name && (
                  <div className="text-danger mt-1">Name must not be empty</div>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  placeholder="Enter Email"
                  onChange={handleChange}
                />
                {isEmpty && !formData.email && (
                  <div className="text-danger mt-1">
                    Email must not be empty
                  </div>
                )}
              </div>

              {!id && (
                <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    placeholder="Enter Password"
                    onChange={handleChange}
                  />
                  {isEmpty && !formData.password && (
                    <div className="text-danger mt-1">
                      Password must not be empty
                    </div>
                  )}
                </div>
              )}

              <div className="col-md-6 mb-3">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  value={formData.description}
                  placeholder="Enter Description"
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Profile Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="d-grid gap-2 mt-3">
              <button
                type="submit"
                className={`btn ${id ? "btn-warning" : "btn-success"} btn-lg`}
              >
                {id ? "Update Doctor" : "Add Doctor"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default RoleC;
