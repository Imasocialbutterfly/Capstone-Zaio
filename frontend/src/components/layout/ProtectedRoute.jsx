import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate("/", { replace: true });
      return;
    }
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      navigate("/", { replace: true });
    }
  }, [user, allowedRoles, navigate]);

  if (!user) return null;
  if (allowedRoles && !allowedRoles.includes(user.role)) return null;

  return children;
};

export default ProtectedRoute;