// import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { useNavigate, useLocation } from "react-router-dom";
// import { useEffect } from "react";
// import logo from "../asset/logohm.webp";
// import "bootstrap/dist/css/bootstrap.min.css";

// function Dashboard() {
//   let auth = localStorage.getItem("token");
//   const location = useLocation();
//   let navigate = useNavigate();

//   // useEffect(() => {
//   //   const publicRoutes = ["/login", "/registration"];

//   //   if (!auth && !publicRoutes.includes(location.pathname)) {
//   //     navigate("/login");
//   //   }
//   // }, [auth, location.pathname, navigate]);

//   // function handleLogout() {
//   //   console.log("handleLogout");
//   //   localStorage.clear();
//   //   navigate("/login");
//   // }

//   return (
//     <Navbar expand="lg" bg="light" variant="light" className="shadow-sm">
//       <Container>
//         <img
//           src={logo}
//           alt="Health Care Logo"
//           style={{ height: "40px", marginRight: "10px" }}
//         />
//         <Navbar.Brand as={Link} to="">
//           Health-care
//         </Navbar.Brand>
//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse id="basic-navbar-nav">
//           {/* <Nav className="me-auto"> */}
//             {/* {!auth ? (
//               <>
//                 <Link className="nav-link" to="/registration">
//                   Registration
//                 </Link>
//                 <Link className="nav-link" to="/login">
//                   Login
//                 </Link>
//               </>
//             ) : ( */}
//               <>
//                 <Nav.Link as={Link} to="/home">
//                   Home
//                 </Nav.Link>

//                 <NavDropdown title="Patient" id="patient-dropdown">
//                   <NavDropdown.Item as={Link} to="/patientC">
//                     Add Patient
//                   </NavDropdown.Item>
//                   <NavDropdown.Item as={Link} to="/patientlistK">
//                     Patient List
//                   </NavDropdown.Item>
//                 </NavDropdown>

//                 <NavDropdown title="Department" id="department-dropdown">
//                   <NavDropdown.Item as={Link} to="/departmentC">
//                     Add Department
//                   </NavDropdown.Item>
//                   <NavDropdown.Item as={Link} to="/departmentlistK">
//                     Department List
//                   </NavDropdown.Item>
//                 </NavDropdown>

//                 <NavDropdown title="Appointment" id="appointment-dropdown">
//                   <NavDropdown.Item as={Link} to="/appointmentC">
//                     Add Appointment
//                   </NavDropdown.Item>
//                   <NavDropdown.Item as={Link} to="/appointmentlistK">
//                     Appointment List
//                   </NavDropdown.Item>
//                 </NavDropdown>

//                 <NavDropdown title="Doctor" id="doctor-dropdown">
//                   <NavDropdown.Item as={Link} to="/roleC">
//                     Add Role
//                   </NavDropdown.Item>
//                   <NavDropdown.Item as={Link} to="/rolelistK">
//                     Role List
//                   </NavDropdown.Item>
//                 </NavDropdown>

//                 {/* <Link
//                   className="nav-link text-danger fw-bold"
//                   to="/login"
//                   onClick={handleLogout}
//                 >
//                   Logout ({auth?.firstName || "Admin"})
//                 </Link>
//               </>
//             )} */}
//           {/* </Nav> */}
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default Dashboard;
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import logo from "../asset/logohm.webp";
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const publicRoutes = ["/login", "/registration"];
    if (!token && !publicRoutes.includes(location.pathname)) {
      navigate("/login");
    }
  }, [token, location.pathname, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/patientDashboard");
  };

  return (
    <Navbar expand="lg" bg="light" variant="light" className="shadow-sm">
      <Container>
        <img
          src={logo}
          alt="Health Care Logo"
          style={{ height: "40px", marginRight: "10px" }}
        />
        <Navbar.Brand as={Link} to="/">
          Health-care
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {!token ? (
              <>
                <Nav.Link as={Link} to="/registration">
                  Registration
                </Nav.Link>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/homeadmin">
                  Home
                </Nav.Link>

                <NavDropdown title="Patient" id="patient-dropdown">
                  <NavDropdown.Item as={Link} to="/patientC">
                    Add Patient
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/patientlistK">
                    Patient List
                  </NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Department" id="department-dropdown">
                  <NavDropdown.Item as={Link} to="/departmentC">
                    Add Department
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/departmentlistK">
                    Department List
                  </NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Appointment" id="appointment-dropdown">
                  <NavDropdown.Item as={Link} to="/appointmentC">
                    Add Appointment
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/appointmentlistK">
                    Appointment List
                  </NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Doctor" id="doctor-dropdown">
                  <NavDropdown.Item as={Link} to="/roleC">
                    Add Role
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/rolelistK">
                    Role List
                  </NavDropdown.Item>
                </NavDropdown>

                <Nav.Link
                  className="text-danger fw-bold"
                  onClick={handleLogout}
                  style={{ cursor: "pointer" }}
                >
                  Logout
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Dashboard;
