// ProtectedRoute.js
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("doctorToken");
  if (!token) {
    return <Navigate to="/doctorLogin" replace />;
  }
  return children;
};

export default ProtectedRoute;
