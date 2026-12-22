
import { useEffect, useState, type ReactNode } from "react";

import RootLoadingPage from "@/routes/RootLoadingPage";
import { CustomerAuthService } from "@/services/allservices.service";
import { useAuthStore } from "@/store/useAuthStrore";

const AuthBootstrap = ({ children }: { children: ReactNode }) => {
  const [initialized, setInitialized] = useState(false);

  const setCustomer = useAuthStore((state) => state.setCustomer);
  const setAuthStatus = useAuthStore((state) => state.setAuthStatus);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      try {
        const customer = await CustomerAuthService.getMe();

        if (!isMounted) return;

        setCustomer(customer);
        setAuthStatus("authenticated");
      } catch (error) {
        console.error("Auth initialization failed:", error);

        if (!isMounted) return;

        logout();
        setAuthStatus("unauthenticated");
      } finally {
        if (isMounted) {
          setInitialized(true);
        }
      }
    };

    void initializeAuth();

    return () => {
      isMounted = false;
    };
  }, [setCustomer, setAuthStatus, logout]);

  if (!initialized) {
    return <RootLoadingPage />;
  }

  return <>{children}</>;
};

export default AuthBootstrap;
