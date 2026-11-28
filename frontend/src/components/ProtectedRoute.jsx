// Only logged in users can access specific things
// https://www.robinwieruch.de/react-router-private-routes/
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children
};

export default ProtectedRoute