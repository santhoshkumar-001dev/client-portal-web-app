
import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStrore";

const PublicRoutes = () => {
  const token = useAuthStore((state) => state.token);
  const customer = useAuthStore((state) => state.customer);

  if (token && customer) {
    return (
      <Navigate
        to={
          customer.mustChangePassword
            ? "/app/mandatory-reset"
            : "/app/customer-portal"
        }
        replace
      />
    );
  }

  return <Outlet />;
};

export default PublicRoutes;
