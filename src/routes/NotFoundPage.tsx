import { Box, Center, HStack, Text, Image, Button } from "@chakra-ui/react";
import { LuChevronLeft } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
// import notFoundImg from "../assets/images/404image.png";
import notFoundImg from "../assets/svg/404-Error-svg.svg";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      minH={"100vh"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
    >
      <Center display={"flex"} gap={4} flexDir={"column"}>
        <Image src={notFoundImg} w={300} />
        <Text
          fontSize={34}
          fontWeight={"800"}
          textAlign={"center"}
          textTransform={"capitalize"}
          color={"#1f2937"}
          _dark={{ color: "#dbe9fcff" }}
          mb={10}
        >
          Page does not exists!
        </Text>
        <HStack>
          <Button
            colorPalette={"green"}
            variant={"subtle"}
            onClick={() => {
              navigate(-1);
            }}
          >
            <LuChevronLeft
              // color={"rgb(5 122 85)"}
              size={26}
              fontWeight={"bold"}
            />
            <Text
              fontSize={13}
              // fontWeight={"semibold"}
              textAlign={"center"}
              // color={"rgb(5 122 85)"}
              // _dark={{ color: "#9eedb8ff", fontWeight: 400 }}
              textTransform={"capitalize"}
              cursor={"pointer"}
            >
              Go back
            </Text>
          </Button>
          <Button
            colorPalette={"green"}
            variant={"outline"}
            onClick={() => {
              navigate("/");
            }}
          >
            <Text
              fontSize={13}
              textAlign={"center"}
              textTransform={"capitalize"}
              cursor={"pointer"}
            >
              Home
            </Text>
          </Button>
        </HStack>
      </Center>
    </Box>
  );
};

export default NotFoundPage;
