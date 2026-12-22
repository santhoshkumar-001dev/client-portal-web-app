import whiteLogo from "@/assets/logo/logo-white.png";
import blackLogo from "@/assets/logo/logo-black.png";
import { useColorMode } from "../ui/color-mode";
import { Image } from "@chakra-ui/react";

const LogoImage = () => {
  const { colorMode } = useColorMode();
  return (
    <>
      <Image
        width={{ base: "40%", md: 140 }}
        src={colorMode === "dark" ? whiteLogo : blackLogo}
        alt="Sidharth Logo"
      />
    </>
  );
};

export default LogoImage;
