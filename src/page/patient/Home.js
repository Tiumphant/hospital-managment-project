import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import doctorImage from "../asset/doctor.jpg";
import neurology from "../asset/neurology.jpeg";
import cardiology from "../asset/cardiology.jpg";
import orthopadic from "../asset/orthepadic.png";
import Gynecology from "../asset/Gynecology.jpeg";
import Pediatrics from "../asset/Pediatrics.jpg";
import Emergency from "../asset/Emergency.jpeg";
import "../../home.css";
import PatientDashboard from "./PatientDashboard";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { motion } from "framer-motion";

function Home() {
  const [summary, setSummary] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
  });

  const api = `https://backend-hospital-managment-7.onrender.com/api/appointment`;
  const doctorApi = `https://backend-hospital-managment-7.onrender.com/api/role`;
  const patientApi = `https://backend-hospital-managment-7.onrender.com/api/patient`;

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [appointmentsRes, doctorsRes, patientsRes] = await Promise.all([
          axios.get(api),
          axios.get(doctorApi),
          axios.get(patientApi),
        ]);

        setSummary({
          appointments: appointmentsRes.data.length,
          doctors: doctorsRes.data.length,
          patients: patientsRes.data.length,
        });
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
    const interval = setInterval(fetchCounts, 5000);
    return () => clearInterval(interval);
  }, []);

  const departments = [
    { name: "🧠 Neurology", img: neurology },
    { name: "❤️ Cardiology", img: cardiology },
    { name: "🦴 Orthopedics", img: orthopadic },
    { name: "🧑‍⚕️ Pediatrics", img: Pediatrics },
    { name: "👩‍⚕️ Gynecology", img: Gynecology },
    { name: "🏥 Emergency & Trauma", img: Emergency },
  ];

  return (
    <>
      <PatientDashboard />
      <section className="stats-section py-5 bg-white text-center">
        <div className="container">
          <motion.h2
            className="fw-bold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Dashboard Overview
          </motion.h2>
          <div className="row justify-content-center">
            <div className="col-md-4 mb-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h4>Total Appointments</h4>
                <p className="display-5 text-primary fw-bold">
                  {summary.appointments}
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h4>Total Doctors</h4>
                <p className="display-5 text-success fw-bold">
                  {summary.doctors}
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-4 bg-light rounded shadow-sm">
                <h4>Total Patients</h4>
                <p className="display-5 text-danger fw-bold">
                  {summary.patients}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="content">
            <h1 className="design">Health Care</h1>
            <p>
              The goal of this Hospital Management System is to digitize and
              automate hospital workflows, reducing paperwork, eliminating
              errors, and enhancing the patient experience.
            </p>
            <Link to="/appointment">
              <button className="btn-primary">Book an Appointment</button>
            </Link>
          </div>
          <div className="image-container">
            <img src={doctorImage} alt="Doctor" />
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="departments py-5 bg-light">
        <h1 className="text-center"> Our Departments</h1>
        <div className="container">
          <motion.h2
            className="text-center fw-bold mb-5"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          ></motion.h2>

          <div className="row row-cols-1 row-cols-md-3 g-4">
            {departments.map((dept, idx) => (
              <motion.div
                key={idx}
                className="col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
              >
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                  <div style={{ height: "220px", overflow: "hidden" }}>
                    <img
                      src={dept.img}
                      alt={dept.name}
                      className="w-100"
                      style={{
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                  </div>
                  <div className="card-body text-center bg-white">
                    <h5 className="card-title fw-semibold">{dept.name}</h5>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="appointment text-center py-5">
        <div className="container">
          <motion.h2
            className="fw-bold"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Book an Appointment
          </motion.h2>
          <Link to="/appointment">
            <button className="btn btn-outline-primary btn-lg mt-3">
              Get Started
            </button>
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact py-5 bg-dark text-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Contact Us</h2>
          <p>📍 123, Main Street, Your City</p>
          <p>📞 Emergency: +1 800 123 4567</p>
          <p>📧 Email: contact@hospital.com</p>
        </div>
      </section>
    </>
  );
}

export default Home;
