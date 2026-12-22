import { useAuth } from "@/hooks/AuthProvider";
import useFetchingStateHook from "@/hooks/useFetchingStateHook";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import {
  Box,
  Skeleton,
  EmptyState,
  VStack,
  Grid,
  Text,
  Float,
  Button,
  GridItem,
  Dialog,
  Portal,
  Icon,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import type { FileDetailsType } from "../customization/utils/types";
import { IoMdDownload } from "react-icons/io";
import { TbFileSad } from "react-icons/tb";
import { BiSolidFilePdf } from "react-icons/bi";
import CustomerFilePreview, {
  type PreviewFile,
} from "../agrementProgress/CustomerFilePreview";

type FilesPreviewModelControlType = {
  defaultActive: boolean | number;
};

const ParentDocumentsPage = () => {
  const { user } = useAuth();
  const { loading, setLoading, error, setError } = useFetchingStateHook();

  const [filesData, setFilesData] = useState<FileDetailsType[] | null>(null);

  const getFiles = async () => {
    try {
      const endPoint: string = `/parent-document/${user!.bookingToken}`;
      const response = await customerPortalAxiosInstance.get(endPoint);

      if (response.status === 200) {
        console.log(response.data);
        if (response.data.length > 0) {
          setFilesData(response.data);
        }
      }
    } catch (err) {
      console.error(err);
      setError(true);
      toast.error("Error while getting files");
    } finally {
      setLoading(false);
    }
  };

  const [control, setControl] = useState<FilesPreviewModelControlType>({
    defaultActive: false,
  });

  // file previw handler
  const filePreviewHandler = (index: number) => {
    setControl((prev) => {
      return { ...prev, defaultActive: index };
    });
  };

  useEffect(() => {
    getFiles();
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // const handleDownload = async ({
  //   fileUrl,
  //   fileName,
  // }: {
  //   fileUrl: string;
  //   fileName: string;
  // }) => {
  //   // 1. Fetch file or create blob
  //   const response = await fetch(fileUrl, {
  //     referrerPolicy: "strict-origin-when-cross-origin",
  //   });
  //   const blob = await response.blob();

  //   // 2. Create a local URL for the blob
  //   const url = window.URL.createObjectURL(blob);

  //   // 3. Create a hidden 'a' element and click it
  //   const link = document.createElement("a");
  //   link.href = url;
  //   link.setAttribute("download", fileName);
  //   document.body.appendChild(link);
  //   link.click();

  //   // 4. Clean up
  //   link.parentNode?.removeChild(link);
  //   window.URL.revokeObjectURL(url);
  // };

  if (loading) {
    return (
      <Box>
        <Grid
          gap="4"
          pt="12"
          w="full"
          h="100vh"
          alignContent="start"
          gridTemplateColumns={{
            base: "repeat(2,1fr)",
            sm: "repeat(2,1fr)",
            md: "repeat(3,1fr)",
            lg: "repeat(4,1fr)",
            xl: "repeat(5,1fr)",
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => {
            return <Skeleton key={i} height={60} />;
          })}
        </Grid>
      </Box>
    );
  }
  if (error) {
    return <ErrorPage />;
  }

  if (!filesData || filesData.length <= 0) {
    return (
      <EmptyState.Root size={"lg"}>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <TbFileSad />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>Parent Documents Not Available!</EmptyState.Title>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  const previewFiles: PreviewFile[] = (filesData ?? [])
    .filter((file): file is FileDetailsType & { url: string } =>
      Boolean(file.url),
    )
    .map((file) => ({
      fileName: file.fileName || "Unknown file",
      fileType: file.fileType || "",
      url: file.url,
    }));

  return (
    <Box w={"full"} h={"full"}>
      <Box w="full" h="fit">
        <Box pt={4} spaceY={4}>
          {/* <Button
              onClick={() => {
                // Code Block
              }}
              variant={"solid"}
              display={"block"}
              size={"sm"}
              ml={"auto"}
            >
              Download All
            </Button> */}
          <Grid
            gap="4"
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
            {Array.isArray(filesData) &&
              filesData.map((item: FileDetailsType, index: number) => {
                return (
                  <GridItem colSpan={1} asChild>
                    <VStack
                      className="group"
                      cursor="pointer"
                      overflow={"hidden"}
                      border={"2px solid transparent"}
                      rounded={"lg"}
                      _hover={{
                        scale: 1.02,
                      }}
                      transition={"ease-in-out 300ms all"}
                      key={index}
                      pos={"relative"}
                      h="full"
                      p="4"
                      onClick={() => filePreviewHandler(index)}
                    >
                      <Float
                        top={5}
                        right={5}
                        opacity={0}
                        transition="opacity 0.2s ease-in"
                        _groupHover={{ opacity: 1 }}
                      >
                        {/* <FileBlobDownloadButton url={item.url ?? ""} /> */}

                        <Button
                          colorPalette={"green"}
                          // onClick={() =>
                          //   item.url
                          //     ? handleDownload({
                          //       fileUrl: item.url,
                          //       fileName: item.fileName
                          //         ? item.fileName
                          //         : `file ${index + 1}`,
                          //     })
                          //     : null
                          // }
                          onClick={(e) => e.stopPropagation()}
                          asChild
                          size={"2xs"}
                          variant={"surface"}
                        >
                          <a href={item.url} target="_blank">
                            <IoMdDownload />
                          </a>
                        </Button>
                      </Float>

                      {/* <Image w="16" src={fileIconSVG} /> */}
                      <Icon color={"red"}>
                        <BiSolidFilePdf size={60} />
                      </Icon>
                      <Text
                        w={"100%"}
                        textWrap="wrap"
                        fontSize={{ base: "xs", md: "sm" }}
                        textAlign={"center"}
                        overflow={"hidden"}
                        textOverflow={"ellipsis"}
                        // overflow={"hidden"}
                        // truncate={true}
                      >
                        {item?.fileName ? item?.fileName : "Unkown"}
                      </Text>
                    </VStack>
                  </GridItem>
                );
              })}
          </Grid>
        </Box>
        {typeof control.defaultActive === "number" && (
          <Dialog.Root
            open
            closeOnEscape={false}
            closeOnInteractOutside={false}
            size="full"
            motionPreset="slide-in-bottom"
            onOpenChange={(details) => {
              if (!details.open) {
                setControl({ defaultActive: false });
              }
            }}
          >
            <Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Body p={2}>
                    <CustomerFilePreview
                      files={previewFiles}
                      onClose={() => setControl({ defaultActive: false })}
                      initialIndex={control.defaultActive}
                    />
                  </Dialog.Body>
                </Dialog.Content>
              </Dialog.Positioner>
            </Portal>
          </Dialog.Root>
        )}
      </Box>
    </Box>
  );
};

export default ParentDocumentsPage;
