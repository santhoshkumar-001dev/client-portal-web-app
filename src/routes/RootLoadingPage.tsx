import LogoImage from "@/components/local/LogoImage";
import { Box, Flex, Spinner, Text, VStack } from "@chakra-ui/react";

const RootLoadingPage = () => {
  return (
    <Box
      w={"full"}
      minH={"vh"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
    >
      <VStack gap={4}>
        <LogoImage />
        <Flex gap={2}>
          <Spinner color={"green.500"} />
          <Text color={"fg.muted"}>Loading...</Text>
        </Flex>
      </VStack>
    </Box>
  );
};

export default RootLoadingPage;
