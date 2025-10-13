import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

type ProtectedRouteProps = {
  children: React.ReactElement;
};

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, initializing } = useAuth();

  if (initializing) return null; // could be a spinner
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;


