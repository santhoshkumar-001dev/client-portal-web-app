import { memo } from "react";
import { useAuth } from "@/hooks/AuthProvider";
import {
  Avatar,
  Box,
  Float,
  HStack,
  Icon,
  Text,
  VStack,
} from "@chakra-ui/react";
import { TiArrowBack, TiArrowForward } from "react-icons/ti";
import FilesComp from "../fileComp/FilesComp";
import ReplyBubble from "./ReplyBubble";
import { pickPalette } from "@/utils/HelperFunctions";
import type { ChatFileDetailsType } from "@/pages/customization/utils/types";

export interface ChatType {
  token: string;
  userName: string;
  message: string;
  createdAt: string;

  type?: string;
  reply?: boolean;
  pinnedChatToken?: string | null;

  fileDetails?: ChatFileDetailsType[] | null;
}

const ChatBubbleContainer = memo(
  ({
    chatData,
    handleSetPinReply,
    getChatData,
  }: {
    chatData: ChatType;
    handleSetPinReply: (reply: ChatType | null) => void;
    getChatData: (token: string) => ChatType | undefined;
  }) => {
    const { user } = useAuth();

    const byUser = user?.username == chatData.userName;
    return (
      <Box
        display={"flex"}
        flexDir={"column"}
        alignItems={byUser ? "flex-end" : "start"}
        py={2}
        id={"chat-" + chatData.token}
      >
        <HStack
          flexDir={byUser ? "" : "row-reverse"}
          // minW={"20%"}
          w={"fit"}
          maxW={{ base: "85%" }}
          alignItems={"flex-end"}
          pos={"relative"}
        >
          <Float
            zIndex={20}
            offsetX={-3}
            placement={byUser ? "middle-start" : "middle-end"}
            cursor={"pointer"}
            _hover={{ opacity: 0.5 }}
            onClick={() => {
              handleSetPinReply(chatData);
            }}
            asChild
          >
            {byUser ? (
              <Icon size={"md"} as={TiArrowBack} />
            ) : (
              <Icon size={"md"} as={TiArrowForward} />
            )}
          </Float>
          <VStack gap={1} alignItems={byUser ? "end" : "start"}>
            <Box
              px={2}
              py={2}
              rounded={"xl"}
              roundedBottomLeft={byUser ? "xl" : "none"}
              roundedBottomRight={byUser ? "none" : "xl"}
              borderStyle={"solid"}
              display={"flex"}
              flexDir={"column"}
              _dark={{ bg: "gray.700" }}
              bg={"white"}
              alignItems={byUser ? "end" : "start"}
              position={"relative"}
              width={"100%"}
              overflow={"hidden"}
              textWrap={"wrap"}
              gap={3}
            >
              {/* // ***************** Reply Bubble in chat Bubble **************** */}
              {chatData.reply && chatData.pinnedChatToken && (
                <ReplyBubble
                  getChatData={getChatData}
                  token={chatData.pinnedChatToken}
                />
              )}

              {chatData.fileDetails && chatData.type == "files" && (
                <FilesComp filesData={chatData.fileDetails} />
              )}

              <VStack
                px={2}
                gap={0}
                alignItems={byUser ? "end" : "start"}
                w={"full"}
              >
                <Text
                  fontSize={12}
                  w={"full"}
                  textAlign={byUser ? "start" : "start"}
                  fontWeight={{ base: 400, md: 400 }}
                  _dark={{ color: "white" }}
                  color={"black"}
                >
                  {chatData.message}
                </Text>
                <Text
                  fontSize={10}
                  fontWeight={500}
                  _dark={{ color: "green.300" }}
                  color={"green"}
                >
                  {!byUser && chatData.userName}
                </Text>
              </VStack>
            </Box>
            <Text fontSize={"10px"} fontWeight={500}>
              {new Date(chatData.createdAt).toLocaleDateString()}{" "}
              {new Date(chatData.createdAt).toLocaleTimeString()}
            </Text>
          </VStack>
          {!byUser && (
            <Avatar.Root
              size={"xs"}
              colorPalette={pickPalette(chatData.userName)}
            >
              <Avatar.Fallback name={chatData.userName} />
            </Avatar.Root>
          )}
        </HStack>
      </Box>
    );
  },
);

export default ChatBubbleContainer;
