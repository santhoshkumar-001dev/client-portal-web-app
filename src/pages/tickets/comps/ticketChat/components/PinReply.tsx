import { Box, Float, Icon, Text, VStack } from "@chakra-ui/react";
import { type Dispatch, type SetStateAction } from "react";
import { LuX } from "react-icons/lu";
import FilesComp from "../fileComp/FilesComp";
import { useAuth } from "@/hooks/AuthProvider";
import type { ChatFileDetailsType } from "@/pages/customization/utils/types";

export interface ChatType {
  token: string;
  userName: string;
  message: string;
  fileDetails?: ChatFileDetailsType[] | null;
}

const PinReply = ({
  pinReply,
  setPinReply,
}: {
  pinReply: ChatType;
  setPinReply: Dispatch<SetStateAction<null | ChatType>>;
}) => {
  const { user, isDark } = useAuth();

  // ============ identify the replied chat and Highlight =============
  const targetChat = (cToken: string) => {
    const target = document.getElementById(`chat-${cToken}`) as HTMLDivElement;

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });

      target.style.backgroundColor = isDark ? "#21512eff" : "#dcfce7";
      // target.style.backgroundColor = "#dcfce7";

      target.style.transition = "background-color 0.3s ease";

      const timeO = () =>
        setTimeout(() => {
          target.style.backgroundColor = "transparent";
        }, 2000);
      timeO();
    }
  };
  return (
    <Box
      data-state="open"
      _open={{
        animation: "fade-in 400ms ease-out",
      }}
      borderTopRadius={"xl"}
      w={"full"}
      pb={0}
      position={"relative"}
    >
      <Float
        placement={"top-end"}
        offsetX={4}
        offsetY={4}
        cursor={"pointer"}
        onClick={() => {
          setPinReply(null);
        }}
        p={2}
        _hover={{ bg: "gray.300" }}
        _dark={{ _hover: { bg: "gray.900" } }}
        rounded={"md"}
      >
        <Icon as={LuX} />
      </Float>
      <VStack
        w={"full"}
        textAlign={"left"}
        bg={"gray.100"}
        _dark={{ bg: "gray.800", borderColor: "green.500" }}
        rounded={"lg"}
        p={3}
        borderLeft={5}
        borderColor={"green.600"}
        borderStyle={"solid"}
        alignItems={"flex-start"}
        onClick={() => {
          targetChat(pinReply.token);
        }}
        cursor={"pointer"}
      >
        <Text
          fontSize={15}
          fontWeight={500}
          textAlign={"left"}
          _dark={{ color: "green.500" }}
          color={"green.600"}
        >
          {pinReply.userName == user?.username ? "You" : pinReply.userName}
        </Text>
        {pinReply.fileDetails && pinReply.fileDetails?.length > 0 && (
          <Box
            w={"full"}
            rounded={"md"}
            p={2}
            opacity={0.6}
            pos={"relative"}
            _before={{
              pos: "absolute",
              h: "100%",
              w: "100%",
              content: "''",
            }}
          >
            <FilesComp filesData={pinReply.fileDetails} />
          </Box>
        )}
        <Text
          fontSize={12}
          fontWeight={500}
          color="gray.700"
          _dark={{ color: "gray.300" }}
          textAlign={"left"}
          lineClamp={2}
        >
          {pinReply.message}
        </Text>
      </VStack>
    </Box>
  );
};

export default PinReply;
