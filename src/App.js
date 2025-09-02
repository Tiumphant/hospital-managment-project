import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./page/patient/Home";
import Login from "./page/Login";
import Registration from "./page/Registration";
import HomeAdmin from "./page/admin/HomeAdmin";
import HomeDoctor from "./page/doctor/HomeDoctor";
import ProtectedRoute from "./ProtectedRoute";
import PatientDashboard from "./page/patient/PatientDashboard";
import DoctorDashboard from "./page/doctor/DoctorDashboard";
import Dashboard from "./page/admin/Dashboard";

import Patient from "./page/patient/component/Patient";
import PatientD from "./page/doctor/component/PatientD";
import PatientlistD from "./page/doctor/component/patientlistD";
import PatientA from "./page/patient/component/PatientA";
import PatientC from "./page/admin/Component/PatientC";
import PatientList from "./page/doctor/component/patientlistD";
import PatientlistK from "./page/admin/Component/PatientlistK";
// import PatientCard from "./page/PatientCard";
// import PatientCardK from "./page/PatientCardK";

import Department from "./page/doctor/component/Department";
import DepartmentC from "./page/admin/Component/DepartmentC";
import Departmentlist from "./page/doctor/component/Departmentlist";
import DepartmentlistK from "./page/admin/Component/DepartmentlistK";

import Appointment from "./page/patient/component/Appointment";
import AppointmentA from "./page/patient/component/AppointmentA";
import AppointmentD from "./page/doctor/component/AppointmentD";
import AppointmentC from "./page/admin/Component/AppointmentC";
import Appointmentlist from "./page/doctor/component/Appointmentlist";
import AppointmentlistK from "./page/admin/Component/AppointmentlistK";

import Role from "./page/patient/component/Role";
import RoleA from "./page/patient/component/RoleA";
import RoleC from "./page/admin/Component/RoleC";
import RoleD from "./page/doctor/component/RoleD";
import Rolelist from "./page/doctor/component/Rolelist";
import RolelistK from "./page/admin/Component/RolelistK";
import EditAppointment from "./page/patient/component/EditAppointment";
import Doctorlogin from "./page/doctor/Doctorlogin";
function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/doctorDashboard"
          element={
            <ProtectedRoute>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Home />} />
        <Route path="/homeadmin" element={<HomeAdmin />} />
        <Route path="/homedoctor" element={<HomeDoctor />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/patientdashboard" element={<PatientDashboard />} />
        <Route path="/doctordashboard" element={<DoctorDashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patient" element={<Patient />} />
        <Route path="/patient/:id" element={<Patient />} />
        <Route path="/patientD" element={<PatientD />} />
        <Route path="/patientD/:id" element={<PatientD />} />
        <Route path="/patientC" element={<PatientC />} />
        <Route path="/patientC/:id" element={<PatientC />} />
        <Route path="/patientA" element={<PatientA />} />
        <Route path="/patientA/:id" element={<PatientA />} />
        <Route path="/patientlist" element={<PatientList />} />
        <Route path="/patientlistK" element={<PatientlistK />} />
        <Route path="/patientlistK/:id" element={<PatientlistK />} />
        {/* <Route path="/patientcard" element={<PatientCard />} />
        <Route path="/patientcard/:id" element={<PatientCard />} />
        <Route path="/patientcardK" element={<PatientCardK />} />
        <Route path="/patientcardK/:id" element={<PatientCardK />} /> */}
        <Route path="/department" element={<Department />} />
        <Route path="/department/:id" element={<Department />} />
        <Route path="/departmentC" element={<DepartmentC />} />
        <Route path="/departmentC/:id" element={<DepartmentC />} />
        <Route path="/departmentlist" element={<Departmentlist />} />
        <Route path="/departmentlistK" element={<DepartmentlistK />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/appointmentA" element={<AppointmentA />} />
        <Route path="/appointmentA/:id" element={<AppointmentA />} />
        <Route path="/appointmentD" element={<AppointmentD />} />
        <Route path="/appointmentD/:id" element={<AppointmentD />} />
        <Route path="/appointmentC" element={<AppointmentC />} />
        <Route path="/appointmentC/:id" element={<AppointmentC />} />
        <Route path="/appointmentlist" element={<Appointmentlist />} />
        <Route path="/appointmentlistK" element={<AppointmentlistK />} />
        <Route path="/editappointment" element={<EditAppointment />} />
        <Route path="/editappointment/:id" element={<EditAppointment />} />
        <Route path="/role" element={<Role />} />
        <Route path="/roleA" element={<RoleA />} />
        <Route path="/roleA/:id" element={<RoleA />} />
        <Route path="/roleC" element={<RoleC />} />
        <Route path="/roleC/:id" element={<RoleC />} />
        <Route path="/roleD" element={<RoleD />} />
        <Route path="/roleD/:id" element={<RoleD />} />
        <Route path="/rolelist" element={<Rolelist />} />
        <Route path="/rolelistK" element={<RolelistK />} />
        <Route path="/doctorlogin" element={<Doctorlogin />} />
        <Route path="/patientlistD" element={<PatientlistD />} />
        <Route path="/patientlistD/:id" element={<PatientlistD />} />
      </Routes>
    </Router>
  );
}

export default App;
