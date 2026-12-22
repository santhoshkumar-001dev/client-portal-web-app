import { Box, Container, HStack } from "@chakra-ui/react";
import { useState } from "react";
import LoginHero from "./LoginHero";
import LoginForm from "./LoginForm";
import ForgotPassword from "./ForgotPassword";

const LoginPage = () => {
  const [forgotModal, setForgotModal] = useState(false);

  return (
    <Box h="svh" overflowY="auto" position="relative">
      <Container my="auto" h="full">
        <HStack w="full" justify="space-between" gap={4} h="full">
          {/* Login Hero */}
          <Box display={{ base: "none", lg: "block" }} flex="1">
            <LoginHero />
          </Box>

          {/* Login Form */}
          <Box width={{ base: "full", lg: "420px" }}>
            <LoginForm openForgotpassword={setForgotModal} />
          </Box>
        </HStack>
      </Container>

      {/* Forgot Password Modal */}
      <ForgotPassword open={forgotModal} setOpen={setForgotModal} />
    </Box>
  );
};

export default LoginPage;
