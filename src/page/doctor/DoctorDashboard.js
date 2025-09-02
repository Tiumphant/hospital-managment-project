import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../asset/logohm.webp";
import "bootstrap/dist/css/bootstrap.min.css";

function DoctorDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const doctorToken = localStorage.getItem("doctorToken");
  const doctorInfo = JSON.parse(localStorage.getItem("doctorInfo") || "{}");

  const [auth, setAuth] = useState(doctorToken);

  useEffect(() => {
    const publicRoutes = ["/doctorLogin", "/roleD"];
    if (!doctorToken && !publicRoutes.includes(location.pathname)) {
      navigate("/doctorLogin");
    }
  }, [doctorToken, location.pathname, navigate]);

  function handleLogout() {
    localStorage.removeItem("doctorToken");
    localStorage.removeItem("doctorInfo");
    setAuth(null);
    navigate("/doctorLogin");
  }

  return (
    <Navbar expand="lg" bg="light" variant="light" className="shadow-sm">
      <Container>
        <img
          src={logo}
          alt="Health Care Logo"
          style={{ height: "40px", marginRight: "10px" }}
        />
        <Navbar.Brand as={Link} to="">
          Health-care
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/homedoctor">
              Home
            </Nav.Link>

            <NavDropdown title="Patient" id="patient-dropdown">
              <NavDropdown.Item as={Link} to="/patientlistD">
                Patient List
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Department" id="department-dropdown">
              <NavDropdown.Item as={Link} to="/departmentlist">
                Department List
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Appointment" id="appointment-dropdown">
              <NavDropdown.Item as={Link} to="/appointmentlist">
                Check & Update Appointment List
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/appointmentD">
                Check & Update Appointment
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Doctor" id="doctor-dropdown">
              <NavDropdown.Item as={Link} to="/rolelist">
                Doctor List
              </NavDropdown.Item>
            </NavDropdown>

            <Link
              className="nav-link text-danger fw-bold"
              to="/doctorLogin"
              onClick={handleLogout}
            >
              Logout ({doctorInfo?.firstName || "Doctor"})
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default DoctorDashboard;
