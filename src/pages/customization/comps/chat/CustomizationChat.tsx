import {
  Box,
  Input,
  IconButton,
  HStack,
  Text,
  Float,
  VStack,
  Spinner,
  FileUpload,
  useFileUpload,
  EmptyState,
} from "@chakra-ui/react";
import { LuFile, LuMessagesSquare, LuSend, LuX } from "react-icons/lu";
import { TiArrowBack, TiArrowForward } from "react-icons/ti";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

import FilesComp from "../chat/fileComp/FilesComp";
import toast from "react-hot-toast";
import { MdAttachFile } from "react-icons/md";
import { useQuery, type QueryFunctionContext } from "react-query";

import { Avatar } from "@/components/ui/avatar";
import { useColorMode } from "@/components/ui/color-mode";
import type {
  CustomizationChatType,
  CusRowType,
} from "@/pages/customization/utils/types";
import { useAuth } from "@/hooks/AuthProvider";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";

type ChatControlType = {
  loading: boolean;
  btnLoading: boolean;
};

const getAllChats = async ({
  queryKey,
}: QueryFunctionContext<
  [string, string, CustomizationChatType["chatSegment"]]
>) => {
  const [_, token] = queryKey;

  // console.log(token, seg);
  let endPoint = `/customization/${token}/chat?softwareName=csm&tab=Customer`;

  const response = await customerPortalAxiosInstance.get(endPoint);
  // console.log(response);
  return response.data;
};

const colorPalette = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
  "pink",
  "teal",
  "cyan",
  "gray",
];
const pickPalette = (name: string) => {
  const index = name.charCodeAt(0) % colorPalette.length;
  return colorPalette[index];
};

// ******************************** COMPONENT START **************************************

const CustomizationChat = ({
  customizationData,
}: {
  customizationData: CusRowType;
}) => {
  // ============ Color mode Declarations ================
  const mode = useColorMode();

  const isDark = useMemo(() => {
    return mode.colorMode == "dark" ? true : false;
  }, [mode]);

  // ============ Context Declarations ====================
  const { user } = useAuth();

  // ============ Context Declarations ====================
  const [chatData, setChatData] = useState<CustomizationChatType[] | null>(
    null
  );
  const [control, setControl] = useState<ChatControlType>({
    loading: true,
    btnLoading: false,
  });
  const [input, setMessageInput] = useState("");

  const fileUpload = useFileUpload({
    maxFiles: 5,
  });
  let files = fileUpload.acceptedFiles;
  // ========== pinning for rply
  const [pinReply, setPinReply] = useState<CustomizationChatType | null>(null);
  const handleSetPinReply = useCallback(
    (reply: CustomizationChatType | null) => {
      setPinReply(reply);
    },
    []
  );

  // ============= Ref for auto scroll when message changes  =======================
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      // @ts-ignore
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 0);

    return () => clearTimeout(timer);
  }, [chatData]);

  // ============= getting chat data for reply bubble =======================
  const getChatData = useCallback(
    (token: string) => {
      const chatD = chatData?.find((chat) => chat.token == token);
      return chatD;
    },
    [chatData]
  );

  // ============= on send / submit func =======================
  const onSend = async (e: any) => {
    e.preventDefault();

    // return;
    if (input == "") {
      return;
    }

    setControl((prev) => ({ ...prev, btnLoading: true }));

    try {
      const formData = new FormData();

      formData.append("message", input);
      formData.append("bookingToken", customizationData.bookingId);
      formData.append("chatFrom", "Customer");
      formData.append("chatTo", "CRM");
      formData.append("customizationToken", customizationData.token);
      formData.append("userName", String(user?.username));
      formData.append("userRole", "Customer");

      if (pinReply) {
        formData.append("reply", "true");
        formData.append("pinnedChatToken", pinReply.token);
      }

      if (files && files.length > 0) {
        Array.from(files).forEach((file) => {
          formData.append("files", file);
        });
      }

      const endPoint = `customization/${customizationData.token}/chat/add`;
      await customerPortalAxiosInstance.post(endPoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      refetch();
      setPinReply(null);
      fileUpload.clearFiles();
      setMessageInput("");
    } catch (err: any) {
      toast.error(err.message ?? "Something Went wrong");
    } finally {
      setControl((prev) => ({ ...prev, btnLoading: false }));
    }
  };

  // ============ Input Ref and initial focus ==================
  useEffect(() => {
    const inputElement = document.getElementById(
      "chatInput"
    ) as HTMLInputElement;

    if (inputElement) {
      inputElement.focus();
    }
  }, [pinReply]);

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

  // fetch query
  const { refetch } = useQuery(
    ["chats", customizationData.token, "CRM_CUSTOMER"],
    getAllChats,
    {
      refetchOnWindowFocus: false,
      refetchInterval: 4000,
      cacheTime: 0,
      onSuccess: (data: CustomizationChatType[]) => {
        setChatData(data);
      },
    }
  );

  useEffect(() => {
    if (fileUpload.rejectedFiles.length > 0) {
      toast.error("Max File Count is 5");
    }
  }, [fileUpload]);

  // ****************************** COMPONENT STARTS **********************************

  return (
    <VStack h={"80vh"} minH={"300px"} w={"100%"}>
      <Box
        w={"full"}
        bg="#f6f6f7"
        _dark={{ bg: "gray.800" }}
        p={2}
        h={"full"}
        display={"flex"}
        flexDir={"column"}
        rounded={"xl"}
      >
        <Box
          // minH={"400px"}
          // h={"fit"}
          flex={1}
          overflowY={"auto"}
          display={"flex"}
          colorPalette={""}
          flexDir={"column"}
          py={4}
          gap={0}
          px={2}
        >
          {chatData && chatData.length > 0 ? (
            chatData.map((c: CustomizationChatType) => {
              return (
                <ChatBubbleContainer
                  key={c.token}
                  chatData={c}
                  handleSetPinReply={handleSetPinReply}
                  getChatData={getChatData}
                />
              );
            })
          ) : (
            <EmptyState.Root h="full" w="full">
              <EmptyState.Content alignContent="center" h="full">
                <EmptyState.Indicator>
                  <LuMessagesSquare fontSize={40} />
                </EmptyState.Indicator>
              </EmptyState.Content>
            </EmptyState.Root>
          )}
          {/* Invisible div to scroll into view */}
          <div ref={messagesEndRef} />
        </Box>
        <Box w={"full"} display={"flex"} flexDir={"column"}>
          <VStack
            w={"full"}
            bg="white"
            _dark={{ bg: "gray.900" }}
            rounded={"xl"}
            p={2}
          >
            {pinReply && (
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
                  <LuX />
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
                    {pinReply.userName == user?.username
                      ? "You"
                      : pinReply.userName}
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
                      <FilesComp
                        filesData={pinReply.fileDetails}
                        isInput={true}
                      />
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
            )}
            {fileUpload.acceptedFiles &&
              fileUpload.acceptedFiles.length > 0 && (
                <FileUpload.RootProvider
                  value={fileUpload}
                  display={"flex"}
                  flexDir={"row"}
                  flexWrap={"wrap"}
                  gap={2}
                >
                  {files.map((file) => (
                    <FileUpload.Item
                      w="auto"
                      boxSize={file.type.startsWith("image/") ? "20" : "auto"}
                      p="2"
                      position={"relative"}
                      file={file}
                      key={file.name}
                    >
                      {file.type.startsWith("image/") ? (
                        <FileUpload.ItemPreviewImage w={"100%"} />
                      ) : (
                        <VStack>
                          <LuFile />
                          <Text fontSize={10} textWrap={"wrap"}>
                            {file.name}
                          </Text>
                          {/* <Text fontSize={10}>{file.type}</Text> */}
                        </VStack>
                      )}

                      <Float placement="top-end">
                        <FileUpload.ItemDeleteTrigger
                          boxSize="4"
                          borderRadius={"xl"}
                          bg={"red.500"}
                          display={"flex"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          cursor={"pointer"}
                        >
                          <LuX color="white" />
                        </FileUpload.ItemDeleteTrigger>
                      </Float>
                    </FileUpload.Item>
                  ))}
                </FileUpload.RootProvider>
              )}

            <HStack w={"full"} gap={2} pt={0} asChild>
              <form onSubmit={onSend}>
                <FileUpload.RootProvider value={fileUpload} w={"fit"}>
                  <FileUpload.HiddenInput />
                  <FileUpload.Trigger asChild>
                    <IconButton
                      aria-label="upload file"
                      rounded={"lg"}
                      w={"fit-content"}
                      variant={"outline"}
                      colorPalette={"white"}
                    >
                      {/* <LuFilePlus2 /> */}
                      <MdAttachFile />
                    </IconButton>
                  </FileUpload.Trigger>
                </FileUpload.RootProvider>
                <Input
                  id={"chatInput"}
                  w={"100%"}
                  // variant={"subtle"}
                  type="text"
                  p={4}
                  variant={"outline"}
                  colorPalette={"white"}
                  // _dark={{ bg: "gray.800" }}
                  // border={"none"}
                  value={input}
                  onChange={(e) => {
                    setMessageInput(e.target.value);
                  }}
                />
                <IconButton
                  aria-label="Send message"
                  rounded={"lg"}
                  variant={"solid"}
                  colorPalette={"green"}
                  type="submit"
                  disabled={control.btnLoading}
                >
                  {control.btnLoading ? <Spinner /> : <LuSend />}
                </IconButton>
              </form>
            </HStack>
          </VStack>
        </Box>
      </Box>
    </VStack>
  );
};

// ***************** single Chat Row Container  ************************
const ChatBubbleContainer = memo(
  ({
    chatData,
    handleSetPinReply,
    getChatData,
  }: {
    chatData: CustomizationChatType;
    handleSetPinReply: any;
    getChatData: any;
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
            {byUser ? <TiArrowBack /> : <TiArrowForward />}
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
              {chatData.reply && chatData.pinnedChatToken && (
                <ReplyBubble
                  getChatData={getChatData}
                  token={chatData.pinnedChatToken}
                />
              )}

              {chatData.fileDetails && chatData.fileDetails.length > 0 && (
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
            <Avatar
              size="xs"
              name={chatData.userName}
              bgColor={pickPalette(chatData.userName) + ".100"}
              _dark={{ bgColor: pickPalette(chatData.userName) + ".800" }}
            />
          )}
        </HStack>
      </Box>
    );
  }
);

// ***************** Reply Bubble in chat Bubble ****************8
const ReplyBubble = ({
  getChatData,
  token,
}: {
  getChatData: any;
  token: string;
}) => {
  // ============ Color mode Declarations ================
  const mode = useColorMode();

  const isDark = useMemo(() => {
    return mode.colorMode == "dark" ? true : false;
  }, [mode]);

  const data: CustomizationChatType = getChatData(token);

  const { user } = useAuth();

  // ============ identify the replied chat and Highlight =============
  const targetChat = () => {
    const target = document.getElementById(`chat-${token}`) as HTMLDivElement;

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
      bg={"#f6f6f7"}
      w={"full"}
      _hover={{ bg: "#d7d7d7ff" }}
      _dark={{ bg: "gray.800", _hover: { bg: "gray.900" } }}
      transition={"300ms"}
      borderLeft={"5px solid "}
      borderColor="green.500"
      rounded={"md"}
      p={2}
      cursor={"pointer"}
      onClick={() => {
        targetChat();
      }}
    >
      <Text fontSize={14} opacity={0.9} color={"green.600"} fontWeight={500}>
        {data?.userName == user?.username ? "you" : data?.userName}
      </Text>
      {data?.fileDetails && data?.fileDetails?.length > 0 && (
        <Box
          w={"full"}
          rounded={"md"}
          p={2}
          cursor={"pointer"}
          onClick={() => {
            targetChat();
          }}
          opacity={0.6}
          pos={"relative"}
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
        color={"gray.600"}
      >
        {data?.message}
      </Text>
    </Box>
  );
};

export default CustomizationChat;
