import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../asset/logohm.webp";
import "bootstrap/dist/css/bootstrap.min.css";

function PatientDashboard() {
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
          {/* Left side: optional patient menu */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <NavDropdown title="Patient" id="patient-dropdown">
              <NavDropdown.Item as={Link} to="/patient">
                Apply now
              </NavDropdown.Item>
            </NavDropdown>
            {/* 
            <NavDropdown title="Department" id="department-dropdown">
              <NavDropdown.Item as={Link} to="/departmentlist">
                Department List
              </NavDropdown.Item>
            </NavDropdown> */}

            <NavDropdown title="Appointment" id="appointment-dropdown">
              <NavDropdown.Item as={Link} to="/appointment">
                Add Appointment
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Doctor" id="doctor-dropdown">
              <NavDropdown.Item as={Link} to="/roleA">
                Doctor List
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav className="ms-auto">
            <NavDropdown title="Login" id="login-dropdown">
              <NavDropdown.Item as={Link} to="/login">
                Login as Admin
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/doctorlogin">
                Login as Doctor
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default PatientDashboard;
