import { useEffect, useState } from "react";

export const useMobileDevice = () => {
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);

  //    update the device width
  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { isMobileView };
};
