import React, { useState } from "react";
import axios from "axios";

function RoleD() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    const { name, email, password } = formData;
    if (!name || !email || !password) {
      setError("Name, email, and password are required");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("description", formData.description);
    if (image) data.append("image", image);

    try {
      const res = await axios.post(
        "https://backend-hospital-managment-7.onrender.com/api/role",
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setSuccess(res.data.message);
      setFormData({ name: "", email: "", password: "", description: "" });
      setImage(null);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4">Add Doctor</h2>
      {success && <p className="text-success">{success}</p>}
      {error && <p className="text-danger">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Description</label>
          <input
            type="text"
            className="form-control"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Image</label>
          <input
            type="file"
            className="form-control"
            onChange={handleImageChange}
          />
        </div>
        <button type="submit" className="btn btn-success w-100">
          Add Doctor
        </button>
      </form>
    </div>
  );
}

export default RoleD;
