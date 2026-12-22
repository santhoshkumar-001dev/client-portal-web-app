import { Box, Spinner, Text } from "@chakra-ui/react";
// import { BiLoaderCircle } from "react-icons/bi";

export const PageLoader = () => {
  return (
    <Box
      w={"full"}
      h={"full"}
      display={"flex"}
      flexDirection={"column"}
      justifyContent={"center"}
      alignItems={"center"}
      gap={"1"}
    >
      <Spinner colorPalette={"green"} size={"md"} />
      <Text color={"green.700"} _dark={{ color: "green.300" }}>
        Loading...
      </Text>
    </Box>
  );
};
