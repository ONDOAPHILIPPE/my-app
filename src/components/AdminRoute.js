import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/signin" />;
  if (!isAdmin) return <Navigate to="/" />; // redirect non-admins to home

  return children;
};

export default AdminRoute;
