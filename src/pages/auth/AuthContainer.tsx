import Bgbanner from "@/assets/images/login-bg.jpg";
import { Box } from "@chakra-ui/react";
import { Outlet } from "react-router-dom";

const AuthContainer = () => {
  return (
      <Box
        bgSize="cover"
        bgPos={"center"}
        bgImage={`linear-gradient(to left,#13101052,#131010e6),url(${Bgbanner})`}
        w="full"
        minH="vh"
        zIndex={20}
      >
        <Outlet />
      </Box>
  );
};

export default AuthContainer;
