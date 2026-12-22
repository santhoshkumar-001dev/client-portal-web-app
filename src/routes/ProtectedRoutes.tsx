
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStrore";

const ProtectedRoutes = () => {
  const token = useAuthStore((state) => state.token);
  const customer = useAuthStore((state) => state.customer);
  const location = useLocation();

  if (!token || !customer) {
    return <Navigate to="/auth" replace />;
  }

  const isResetRoute =
    location.pathname === "/app/mandatory-reset";

  if (customer.mustChangePassword && !isResetRoute) {
    return <Navigate to="/app/mandatory-reset" replace />;
  }

  if (!customer.mustChangePassword && isResetRoute) {
    return <Navigate to="/app/customer-portal" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
