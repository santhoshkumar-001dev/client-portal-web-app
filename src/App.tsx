import RoutesContainer from "./routes/RoutesContainer";
import { Toaster } from "react-hot-toast";
import { useTheme } from "next-themes";
import AuthProvider from "./hooks/AuthProvider";

//! ============ The Root App ==============
function App() {
  const { theme } = useTheme();

  //* ============ Main App ===============
  return (
    <>
      {/* //* Auth Provier for whole App Components */}
      <AuthProvider>
        <RoutesContainer />
      </AuthProvider>
      {/* //* Toaster Container */}
      <Toaster
        toastOptions={{
          style: {
            background: theme === "dark" ? "#030712" : "#fff",
            color: theme === "dark" ? "#fff" : "#000",
            padding: "10px 20px 10px 20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
          },
        }}
      />
    </>
  );
}

export default App;
