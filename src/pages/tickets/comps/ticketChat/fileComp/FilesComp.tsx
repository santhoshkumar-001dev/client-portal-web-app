import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import {
  Box,
  Center,
  CloseButton,
  Text,
  Dialog,
  HStack,
  Icon,
  Portal,
  VStack,
  Image,
  Float,
  Button,
} from "@chakra-ui/react";

import { BsFiletypeXlsx, BsFiletypePdf } from "react-icons/bs";
import { LuChevronLeft, LuChevronRight, LuEye, LuFile } from "react-icons/lu";
import { useAuth } from "@/hooks/AuthProvider";
import type { FileDetailsType } from "@/types/ticketChatType";

const FilesComp = ({ filesData }: { filesData: FileDetailsType[] }) => {
  const { isDark } = useAuth();
  const [activePrev, setActivePrev] = useState<number | null>(null);

  return (
    <Box w={"full"}>
      <HStack flexWrap={"wrap"} gap={1}>
        {filesData.map((file: FileDetailsType, i) => {
          if (!file.url) {
            return <LocalFilePreview file={file} key={i} />;
          }

          if (file.fileType.startsWith("image/")) {
            return (
              <Box
                key={i}
                minW={"60px"}
                minH={"60px"}
                maxW={"140px"}
                maxH={"140px"}
                w={"100px"}
                h={"100px"}
                rounded={"lg"}
                border={"1px solid #ccc"}
                overflow={"hidden"}
                _hover={{ scale: 1.1, opacity: 0.8 }}
                transition={"300ms"}
                cursor={"pointer"}
                onClick={() => setActivePrev(i + 1)}
              >
                <Image src={file.url} w={"100%"} loading="lazy" h={"full"} />
              </Box>
            );
          }

          const fileType = file.fileType.split("/")[1];

          return (
            <Box
              key={i}
              minW={"60px"}
              minH={"60px"}
              maxW={"140px"}
              maxH={"140px"}
              w={"100px"}
              h={"100px"}
              p={2}
              bg={isDark ? "gray.600" : "gray.200"}
              _hover={{ bg: isDark ? "gray.600" : "gray.400" }}
              rounded={"lg"}
              asChild
            >
              <a href={file.url} target="_blank">
                <Center h={"full"}>
                  <VStack gap={0}>
                    <Icon
                      as={
                        fileType == "xlsx"
                          ? BsFiletypeXlsx
                          : fileType == "pdf"
                            ? BsFiletypePdf
                            : LuFile
                      }
                      size={"2xl"}
                    />
                    <Text
                      fontSize={10}
                      fontWeight={500}
                      textWrap={"wrap"}
                      w={"60px"}
                      lineHeight={1}
                    >
                      {file.fileName}
                    </Text>
                    <Text fontSize={8} lineHeight={1} fontWeight={500}>
                      {fileType}
                    </Text>
                  </VStack>
                </Center>
              </a>
            </Box>
          );
        })}
        {activePrev && activePrev >= 0 && (
          <FilePreview
            setActivePrev={setActivePrev}
            defaultActive={activePrev}
            filesData={filesData}
          />
        )}
      </HStack>
    </Box>
  );
};

// ***************** Files Priver Modal Dialog ************************
const FilePreview = ({
  defaultActive,
  setActivePrev,
  filesData,
}: {
  defaultActive: number;
  setActivePrev: Dispatch<SetStateAction<number | null>>;
  filesData: FileDetailsType[];
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultActive - 1);
  const { isDark } = useAuth();

  const onBtnClick = (dir: string) => {
    console.log("click");

    if (dir == "left") {
      console.log("left");
      if (activeIndex > 0) {
        setActiveIndex((prev) => prev - 1);
      }
    } else {
      if (activeIndex < filesData.length - 1) {
        setActiveIndex((prev) => prev + 1);
      }
    }
  };

  const [activeFile, setActiveFile] = useState(filesData[activeIndex]);

  useEffect(() => {
    setActiveFile(filesData[activeIndex]);
  }, [activeIndex]);

  const fileType = activeFile.fileType.split("/")[1];

  const carouselBtn = {
    offsetX: -6,
    color: isDark ? "white" : "black",
    _hover: { bg: isDark ? "gray.600" : "gray.300" },
    cursor: "pointer",
    rounded: "xl",
    bg: isDark ? "gray.800" : "white",
    border: "1px solid",
    borderColor: isDark ? "gray.600" : "gray.200",
    height: 8,
    w: 8,
  };
  return (
    <Dialog.Root size={"lg"} defaultOpen closeOnInteractOutside={false}>
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(2px)" zIndex={401} />
        <Dialog.Positioner>
          <Dialog.Content rounded={"xl"} minH={"70vh"}>
            <Dialog.Header
              display={"flex"}
              flexDir={"row"}
              justifyContent={"space-between"}
            >
              <Dialog.Title>
                <Text fontSize={14} fontWeight={500}>
                  {activeFile.fileName}
                </Text>
              </Dialog.Title>
              <HStack>
                <Button
                  colorPalette={"green"}
                  size={"sm"}
                  variant={"subtle"}
                  asChild
                >
                  <a target="_blank" href={activeFile.url}>
                    <Icon as={LuEye} />
                  </a>
                </Button>
                <CloseButton
                  size="sm"
                  onClick={() => {
                    setActivePrev(null);
                  }}
                />
              </HStack>
            </Dialog.Header>
            <Dialog.Body position={"relative"} h={"70vh"} display={"flex"}>
              {activeIndex > 0 && (
                <Float
                  placement={"middle-start"}
                  onClick={() => onBtnClick("left")}
                  {...carouselBtn}
                >
                  <LuChevronLeft size={30} />
                </Float>
              )}
              {activeIndex < filesData.length - 1 && (
                <Float
                  placement={"middle-end"}
                  onClick={() => onBtnClick("right")}
                  {...carouselBtn}
                >
                  <LuChevronRight size={30} />
                </Float>
              )}
              <Box w={"100%"} flex={1}>
                {activeFile.fileType.startsWith("image/") ? (
                  <Image src={activeFile.url} w={"100%"} loading="lazy" />
                ) : (
                  <Box
                    p={2}
                    bg={isDark ? "gray.900" : "gray.50"}
                    _hover={{ bg: isDark ? "gray.800" : "gray.100" }}
                    rounded={"lg"}
                    w={"full"}
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    h={"100%"}
                    asChild
                  >
                    <a href={activeFile.url} target="_blank">
                      <VStack gap={2}>
                        <Icon
                          as={
                            fileType == "xlsx"
                              ? BsFiletypeXlsx
                              : fileType == "pdf"
                                ? BsFiletypePdf
                                : LuFile
                          }
                          size={"2xl"}
                        />
                        <Text fontSize={14} fontWeight={500}>
                          {activeFile.fileName}.{fileType}
                        </Text>
                        {/* <Text fontSize={8} fontWeight={500}>
                     
                    </Text> */}
                      </VStack>
                    </a>
                  </Box>
                )}
              </Box>
            </Dialog.Body>
            {filesData.length > 0 && (
              <Dialog.Footer py={1}>
                <HStack w={"fit"} mx={"auto"} my={2}>
                  {Array.from(
                    { length: filesData.length },
                    (_, index) => index + 1,
                  ).map((_, i) => {
                    return (
                      <Box
                        key={i}
                        h={2}
                        _hover={{ bg: isDark ? "white" : "gray.900" }}
                        cursor={"pointer"}
                        w={2}
                        onClick={() => setActiveIndex(i)}
                        rounded={"full"}
                        bg={
                          i == activeIndex
                            ? isDark
                              ? "white"
                              : "gray.900"
                            : "gray.400"
                        }
                      ></Box>
                    );
                  })}
                </HStack>
              </Dialog.Footer>
            )}
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

// ***************** Local File Preview ************************
const LocalFilePreview = ({ file }: { file: any }) => {
  const fileUrl = URL.createObjectURL(file);

  if (file.type.startsWith("image/")) {
    return <img src={fileUrl} alt={file.name} width={150} />;
  }

  if (file.type === "application/pdf") {
    return <iframe src={fileUrl} width="300" height="400" title={file.name} />;
  }

  if (file.type.startsWith("video/")) {
    return <video src={fileUrl} controls width={300} />;
  }

  if (file.type.startsWith("audio/")) {
    return <audio src={fileUrl} controls />;
  }

  const fileType = file.type;

  return (
    <Box
      w={"100px"}
      h={"100px"}
      bg={"gray.200"}
      _hover={{ bg: "gray.400" }}
      rounded={"lg"}
      asChild
      textWrap={"wrap"}
    >
      {/* <a href={fileUrl} target="_blank"  download={file.name}> */}
      <a href={fileUrl} download={true} target="_blank">
        <Center h={"full"}>
          <VStack gap={2}>
            <Icon
              as={
                fileType == "xlsx"
                  ? BsFiletypeXlsx
                  : fileType == "pdf"
                    ? BsFiletypePdf
                    : LuFile
              }
              size={"2xl"}
            />
            <Text fontSize={10} fontWeight={500} w={"100px"} truncate>
              {file.name}
            </Text>
            {/* <Text fontSize={8} fontWeight={500}>
                     
                    </Text> */}
          </VStack>
        </Center>
      </a>
    </Box>
  );
};

export default FilesComp;
