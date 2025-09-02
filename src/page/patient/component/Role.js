import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import PatientDashboard from "../PatientDashboard";

function Role() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isEmpty, setIsEmpty] = useState(false);

  const urlapi = "https://backend-hospital-managment-7.onrender.com/api/role";
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      fetchRole(id);
    }
  }, [id]);

  const fetchRole = async (id) => {
    try {
      const response = await axios.get(`${urlapi}/${id}`);
      if (response.status === 200) {
        setName(response.data.name);
        setDescription(response.data.description);
        if (response.data.image) {
          setPreview(
            `https://backend-hospital-managment-7.onrender.com/api/role${response.data.image}`
          );
        }
      }
    } catch (error) {
      console.error(
        "Error fetching role:",
        error.response?.data || error.message
      );
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsEmpty(true);

    if (!name || !description) {
      return;
    }

    try {
      if (id) {
        await updateRole(id);
      } else {
        await createRole();
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  const createRole = async () => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      if (image) formData.append("image", image);

      const response = await axios.post(urlapi, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        console.log("Role created successfully:", response.data);
      }
    } catch (error) {
      console.error(
        "Error creating role:",
        error.response?.data || error.message
      );
    }
  };

  const updateRole = async (id) => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      if (image) formData.append("image", image);

      const response = await axios.put(`${urlapi}/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 200) {
        console.log("Role updated successfully:", response.data);
      }
    } catch (error) {
      console.error(
        "Error updating role:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div>
      <PatientDashboard />
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>
          <input
            type="text"
            value={name}
            placeholder="Name"
            onChange={(event) => setName(event.target.value)}
          />
          {isEmpty && !name && (
            <span style={{ color: "red" }}>Must not be empty</span>
          )}
        </label>
        <br />
        <label>
          <input
            type="text"
            value={description}
            placeholder="Description"
            onChange={(event) => setDescription(event.target.value)}
          />
          {isEmpty && !description && (
            <span style={{ color: "red" }}>Must not be empty</span>
          )}
        </label>
        <br />
        <label>
          Upload Image:
          <input type="file" onChange={handleFileChange} />
        </label>
        <br />
        {preview && (
          <div>
            <img src={preview} alt="Preview" width="100" height="100" />
          </div>
        )}
        <br />
        <button type="submit">{id ? "Update" : "Submit"}</button>
      </form>
    </div>
  );
}

export default Role;
