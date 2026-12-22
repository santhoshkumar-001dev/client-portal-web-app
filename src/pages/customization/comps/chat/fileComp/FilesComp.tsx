import { useState } from "react";
import { Box, Center, Text, HStack, VStack, Image } from "@chakra-ui/react";

import { BsFiletypeXlsx, BsFiletypePdf } from "react-icons/bs";
import { LuFile } from "react-icons/lu";
import FilesPreviewModel from "@/components/FilesPreviewModel";
import type { ChatFileDetailsType } from "@/pages/customization/utils/types";

const FilesComp = ({
  filesData,
  isInput = false,
}: {
  filesData: ChatFileDetailsType[];
  isInput?: boolean;
}) => {
  const [activePrev, setActivePrev] = useState<number | null>(null);
  const [filePreview, setFilePreview] = useState<any>({ filesModel: false });

  return (
    <Box w={"full"}>
      <HStack flexWrap={"wrap"} gap={1}>
        {filesData.map((file: ChatFileDetailsType, i) => {
          if (!file.url) {
            return <LocalFilePreview file={file} key={i} />;
          }

          if (file.fileType.startsWith("image/")) {
            return (
              <Box
                key={i}
                minW={"60px"}
                minH={"60px"}
                maxW={isInput ? "50px" : "100px"}
                maxH={isInput ? "50px" : "100px"}
                w={"100px"}
                h={"100px"}
                bg={"gray.100"}
                rounded={"lg"}
                border={"1px solid "}
                borderColor={"gray.200"}
                _dark={{
                  borderColor: "gray.800",
                  bg: "gray.900",
                }}
                overflow={"hidden"}
                _hover={{ scale: 1.03, opacity: 0.5 }}
                transition={"300ms"}
                cursor={"pointer"}
                onClick={() => {
                  setActivePrev(i);
                  setFilePreview({ filesModel: filesData });
                }}
              >
                <Image src={file.url} w={"full"} loading="lazy" h={"full"} />
              </Box>
            );
          }

          const fileType = file.fileType.split("/")[1];

          return (
            <Box
              key={i}
              minW={"60px"}
              minH={"60px"}
              maxW={isInput ? "50px" : "100px"}
              maxH={isInput ? "50px" : "100px"}
              w={"100px"}
              h={"100px"}
              p={2}
              bg={"gray.200"}
              _dark={{ bg: "gray.600", _hover: { bg: "gray.600" } }}
              rounded={"lg"}
              onClick={() => {
                setActivePrev(i);
                setFilePreview({ filesModel: filesData });
              }}
            >
              <Center h={"full"}>
                <VStack gap={0}>
                  {fileType == "xlsx" ? (
                    <BsFiletypeXlsx />
                  ) : fileType == "pdf" ? (
                    <BsFiletypePdf />
                  ) : (
                    <LuFile />
                  )}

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
            </Box>
          );
        })}
        {/* old Preview */}
        {/* {activePrev && activePrev >= 0 && (
          <FilePreview
            setActivePrev={setActivePrev}
            defaultActive={activePrev}
            filesData={filesData}
          />
        )} */}
        {/* Changed Preview */}
        {filePreview.filesModel &&
          typeof filePreview.filesModel !== "boolean" && (
            <FilesPreviewModel
              files={filePreview.filesModel}
              close={setFilePreview}
              activeIndex={activePrev}
            />
          )}
      </HStack>
    </Box>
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
            {fileType == "xlsx" ? (
              <BsFiletypeXlsx />
            ) : fileType == "pdf" ? (
              <BsFiletypePdf />
            ) : (
              <LuFile />
            )}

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
