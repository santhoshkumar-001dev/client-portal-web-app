import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import file from "../assets/svg/file.svg";
import {
  Box,
  Button,
  Float,
  Grid,
  HStack,
  Image,
  Portal,
  Skeleton,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { IoChevronBackOutline } from "react-icons/io5";
import { MdOutlineFullscreen, MdOutlineFullscreenExit } from "react-icons/md";
import {
  LuChevronLeft,
  LuChevronRight,
  LuDownload,
  LuRotateCwSquare,
} from "react-icons/lu";
import type { FileDetailsType } from "@/pages/customization/utils/types";

type FilesPreviewModelType = {
  close: Dispatch<SetStateAction<any>>;
  files: FileDetailsType[];
  activeIndex?: number | null;
};

type FilesPreviewModelControlType = {
  defaultActive: boolean | number;
};

const FilesPreviewModel: React.FC<FilesPreviewModelType> = (
  props: FilesPreviewModelType,
) => {
  // props
  const { close, files, activeIndex } = props;

  const [control, setControl] = useState<FilesPreviewModelControlType>({
    defaultActive: typeof activeIndex == "number" ? activeIndex : false,
  });

  // modal close handler
  const modelcloseHandler = () => {
    close((prev: any) => {
      return { ...prev, filesModel: false };
    });
  };

  // file previw handler
  const filePreviewHandler = (index: number) => {
    setControl((prev) => {
      return { ...prev, defaultActive: index };
    });
  };

  return (
    <Portal>
      <DialogRoot
        open={true}
        size="full"
        scrollBehavior={"inside"}
        placement="center"
        motionPreset="none"
        unmountOnExit={false}
        lazyMount={false}
        preventScroll={false}
      >
        <DialogContent
          w="full"
          h="full"
          className="crmApp fade-up"
          overflow="hidden"
          _dark={{ bgColor: "black" }}
        >
          <DialogHeader p={{ base: "2", sm: "4" }}>
            <DialogTitle fontSize={{ base: "md", sm: "lg" }} fontWeight="600">
              Files
            </DialogTitle>
            <DialogCloseTrigger outline="none" onClick={modelcloseHandler} />
          </DialogHeader>
          <DialogBody w="full" h="full" overflow="auto">
            {typeof control?.defaultActive === "number" ? (
              <FilePreviewComp
                files={files}
                defaultIndex={control.defaultActive}
                setControl={setControl}
              />
            ) : (
              <Grid
                gap="4"
                pt="12"
                w="full"
                h="full"
                alignContent="start"
                gridTemplateColumns={{
                  base: "repeat(2,1fr)",
                  sm: "repeat(2,1fr)",
                  md: "repeat(3,1fr)",
                  lg: "repeat(4,1fr)",
                  xl: "repeat(5,1fr)",
                }}
              >
                {Array.isArray(files) &&
                  files.map((item: FileDetailsType, index: number) => {
                    return (
                      <VStack cursor="pointer" key={index} h="fit" p="4">
                        <Image
                          w="16"
                          src={file}
                          onClick={() => filePreviewHandler(index)}
                        />
                        <Text
                          textWrap="wrap"
                          fontSize={{ base: "sm" }}
                          textAlign={"center"}
                        >
                          {item?.fileName ? item?.fileName : "Unkown"}
                        </Text>
                      </VStack>
                    );
                  })}
              </Grid>
            )}
          </DialogBody>
        </DialogContent>
      </DialogRoot>
    </Portal>
  );
};
export default FilesPreviewModel;

const FilePreviewComp = ({
  files,
  defaultIndex,
  setControl,
}: {
  files: FileDetailsType[];
  defaultIndex: number;
  setControl: any;
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(defaultIndex);
  const [loading, setLoading] = useState(true);
  // states
  const [deg, setDeg] = useState("0deg");
  const [full, setFull] = useState(false);
  // rotate handler
  const rotateHandler = () => {
    setDeg((prev) => {
      if (prev === "0deg") return "90deg";
      if (prev === "90deg") return "180deg";
      if (prev === "180deg") return "270deg";
      if (prev === "270deg") return "0deg";
      return prev;
    });
  };

  //  image size handler
  const imageSizeHandler = () => {
    setFull((prev) => {
      return !prev;
    });
  };

  const onBtnClick = (dir: string) => {
    if (dir == "left") {
      if (activeIndex && activeIndex > 0) {
        setActiveIndex((prev) => prev - 1);
      }
    } else {
      if (activeIndex < files.length - 1) {
        setActiveIndex((prev) => prev + 1);
      }
    }
  };

  const activeFile = useMemo(() => {
    setLoading(true);
    return files[activeIndex];
  }, [activeIndex]);

  // back handler
  const backBtnHandler = () => {
    setControl((prev: any) => {
      return { ...prev, defaultActive: false };
    });
  };

  const isDark = false;
  const carouselBtn = {
    offsetX: 10,
    color: isDark ? "white" : "black",
    _hover: { bg: isDark ? "gray.600" : "gray.300" },
    cursor: "pointer",
    rounded: "md",
    bg: isDark ? "gray.800" : "white",
    border: "1px solid",
    borderColor: isDark ? "gray.600" : "gray.200",
    height: 8,
    w: 8,
    zIndex: 10,
  };

  useEffect(() => {
    setDeg("0deg");
    setFull(false);
  }, [activeIndex]);

  return (
    <VStack w="full" h="100%" gap="4" align="start">
      {activeIndex > 0 && (
        <Float
          placement={"middle-start"}
          onClick={() => onBtnClick("left")}
          {...carouselBtn}
        >
          <LuChevronLeft size={30} />
        </Float>
      )}
      {activeIndex < files.length - 1 && (
        <Float
          placement={"middle-end"}
          onClick={() => onBtnClick("right")}
          {...carouselBtn}
        >
          <LuChevronRight size={30} />
        </Float>
      )}
      {files.length > 1 && (
        <Float placement={"bottom-center"} zIndex={10} offsetY={10}>
          <HStack
            w={"fit"}
            mx={"auto"}
            my={2}
            bg={"gray.100"}
            rounded={"full"}
            py={3}
            px={4}
            top={-20}
            border={"1px solid #ccc"}
          >
            {Array.from({ length: files.length }, (_, index) => index + 1).map(
              (_, i) => {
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
                          ? "green.200"
                          : "green.700"
                        : "gray.400"
                    }
                  ></Box>
                );
              },
            )}
          </HStack>
        </Float>
      )}
      <HStack width="full">
        <HStack w={"full"}>
          <Button
            size="xs"
            color="black"
            outline="none"
            variant="outline"
            borderRadius="md"
            bgColor="transparent"
            onClick={backBtnHandler}
            _dark={{ color: "white" }}
          >
            <IoChevronBackOutline />
            Back
          </Button>
          <Text width="full">{activeFile?.fileName ?? "Unkown"}</Text>
        </HStack>
        {activeFile?.fileType?.split("/")[0] === "image" && (
          <HStack w="full" justify="end">
            <Button size="xs" variant="subtle" onClick={imageSizeHandler}>
              {full ? <MdOutlineFullscreenExit /> : <MdOutlineFullscreen />}
            </Button>
            <Button size="xs" variant="subtle" onClick={rotateHandler}>
              <LuRotateCwSquare />
            </Button>
            <FileBlobDownloadButton url={activeFile.url ?? ""} />
          </HStack>
        )}
      </HStack>
      {activeFile?.fileType?.split("/")[0] === "image" ? (
        <Box w="full" h="full" p="4">
          <Skeleton
            loading={loading}
            variant="shine"
            h={full ? "fit" : "full"}
            w={full ? "100%" : "full"}

            // fit={full ? "cover" : "contain"}
          >
            <Image
              key={activeFile.url}
              rotate={deg}
              h={full ? "fit" : "full"}
              w={full ? "100%" : "full"}
              fit={full ? "cover" : "contain"}
              loading="lazy"
              transition="opacity 0.3s ease-in-out"
              src={activeFile.url}
              onLoad={() => setLoading(false)}
              onError={() => setLoading(false)}
            />
          </Skeleton>
        </Box>
      ) : (
        <Skeleton
          loading={loading}
          variant="shine"
          h={full ? "fit" : "full"}
          w={full ? "100%" : "full"}
          // fit={full ? "cover" : "contain"}
        >
          <iframe
            height="100%"
            width="100%"
            title="file Preview"
            src={activeFile.url}
            onLoad={() => setLoading(false)}
            onError={() => setLoading(false)}
          ></iframe>
        </Skeleton>
      )}
    </VStack>
  );
};

const FileBlobDownloadButton = ({ url }: { url: string }) => {
  const fileUrl = url;

  const handleDownload = async () => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "no-access-image.png"; // name for the downloaded file
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      size={"xs"}
      colorPalette={"green"}
      variant={"subtle"}
      // className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
    >
      <LuDownload />
    </Button>
  );
};
