import { Box, Text } from "@chakra-ui/react";
import FilesComp from "../fileComp/FilesComp";
import { useAuth } from "@/hooks/AuthProvider";
import type { ChatFileDetailsType } from "@/pages/customization/utils/types";

type ReplyChatData = {
  userName: string;
  message: string;
  fileDetails?: ChatFileDetailsType[] | null;
};

type ReplyBubbleProps = {
  getChatData: (token: string) => ReplyChatData | undefined;
  token: string;
};

const ReplyBubble = ({ getChatData, token }: ReplyBubbleProps) => {
  const data = getChatData(token);
  const { user, isDark } = useAuth();

  const targetChat = () => {
    const target = document.getElementById(`chat-${token}`);

    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "center" });

    target.style.backgroundColor = isDark ? "#21512eff" : "#dcfce7";
    target.style.transition = "background-color 0.3s ease";

    setTimeout(() => {
      target.style.backgroundColor = "transparent";
    }, 2000);
  };

  if (!data) return null;

  return (
    <Box
      bg="#f6f6f7"
      w="full"
      _hover={{ bg: "#d7d7d7ff" }}
      _dark={{ bg: "gray.800", _hover: { bg: "gray.900" } }}
      transition="300ms"
      borderLeft="5px solid"
      borderColor="green.500"
      rounded="md"
      p={2}
      cursor="pointer"
      onClick={targetChat}
    >
      <Text fontSize={14} opacity={0.9} color="green.600" fontWeight={500}>
        {data.userName === user?.username ? "you" : data.userName}
      </Text>

      {data.fileDetails && data.fileDetails.length > 0 && (
        <Box
          w="full"
          rounded="md"
          p={2}
          opacity={0.6}
          pos="relative"
          _before={{
            pos: "absolute",
            h: "100%",
            w: "100%",
            content: "''",
          }}
        >
          <FilesComp filesData={data.fileDetails} />
        </Box>
      )}

      <Text
        fontSize={12}
        opacity={0.8}
        _dark={{ color: "gray.300" }}
        color="gray.600"
      >
        {data.message}
      </Text>
    </Box>
  );
};

export default ReplyBubble;