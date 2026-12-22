import { Box, Container, HStack } from "@chakra-ui/react";
import ResetPasswordForm from "./ResetPasswordForm";
import LoginHero from "./LoginHero";
// import LoginHero from './templates/LoginHero'

const ResetPasswordPage = () => {
  return (
    <Container>
      <HStack w="full" minH="vh" justify={"space-between"}>
        <Box display={{ base: "none", md: "block" }} flex={"1"}>
          <LoginHero />
        </Box>
        <Box width={{ base: "full", md: "420px" }}>
          <ResetPasswordForm />
        </Box>
      </HStack>
    </Container>
  );
};

export default ResetPasswordPage;
