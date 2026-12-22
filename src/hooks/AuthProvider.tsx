/* eslint-disable react-refresh/only-export-components */

import {
  useState,
  useEffect,
  useContext,
  createContext,
  useMemo,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

import RootLoadingPage from "@/routes/RootLoadingPage";
import type { customerUserType } from "@/utils/crmTypes";
import { useColorMode } from "@/components/ui/color-mode";
import { showErrorToast } from "@/utils/HelperFunctions";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import type { ActiveProjectType } from "@/types/alltypes.types";

type AuthContextApiType = {
  isLoggedIn: boolean;
  loginUser: (user: customerUserType, id: string) => void;
  logOutUser: () => void;
  user: customerUserType | null;
  isDark: boolean;
  setUser: Dispatch<SetStateAction<customerUserType | null>>;
  token: string | null;
  setSelectedProject: Dispatch<SetStateAction<ActiveProjectType | null>>;
  selectedProject: ActiveProjectType | null;
};

const AuthContext = createContext<AuthContextApiType | null>(null);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<customerUserType | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<ActiveProjectType | null>(null);

  const mode = useColorMode();

  const isDark = useMemo(() => mode.colorMode === "dark", [mode.colorMode]);

  const loginUser = (user: customerUserType, id: string) => {
    setToken(id);
    setIsLoggedIn(true);
    setUser(user);
  };

  const logOutUser = () => {
    setUser(null);
    setIsLoggedIn(false);
    setToken(null);
    setSelectedProject(null);
    localStorage.removeItem("customerAppAuthToken");
  };

  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem("customerAppAuthToken");

        if (!storedToken) {
          if (isMounted) logOutUser();
          return;
        }

        const response = await customerPortalAxiosInstance.get(
          `refresh/${storedToken}`,
        );

        if (!isMounted) return;

        if (response.status === 200) {
          const refData = response.data;
          loginUser(refData.user, refData.id);
        } else {
          logOutUser();
        }
      } catch (error) {
        if (!isMounted) return;

        console.error("Error checking authentication status:", error);
        showErrorToast("Error checking authentication status");
        logOutUser();
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void initializeAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <RootLoadingPage />;
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        loginUser,
        logOutUser,
        user,
        isDark,
        setUser,
        token,
        selectedProject,
        setSelectedProject,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};