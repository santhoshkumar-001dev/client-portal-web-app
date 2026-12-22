import type {
  CusRowType,
  FileDetailsType,
} from "@/pages/customization/utils/types";
import { Box, HStack, Grid, VStack, Text, Center } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { TbFileFilled } from "react-icons/tb";
import FilesPreviewModel from "@/components/FilesPreviewModel";
import { FaRegFolderOpen } from "react-icons/fa";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { showErrorToast } from "@/utils/HelperFunctions";
import { PageLoader } from "@/components/PageLoader";

const FilesTab = ({ data }: { data: CusRowType }) => {
  const [filePreview, setFilePreview] = useState<any>({ filesModel: false });

  const [pageLoading, setPageLoading] = useState<boolean>(true);
  const [filesData, setFilesData] = useState<FileDetailsType[] | null>(null);

  const getFilesData = async () => {
    try {
      setPageLoading(true);
      const response = await customerPortalAxiosInstance.get(
        `customization/${data.token}/files`,
      );
      if (response.status == 200) {
        // console.log(response);
        setFilesData(response.data);
      } else {
        // console.log(response);
      }
    } catch (err: any) {
      // console.log(err);
      showErrorToast(err);
    } finally {
      setPageLoading(false);
    }
  };
  useEffect(() => {
    getFilesData();
  }, []);

  if (pageLoading) {
    return <PageLoader />;
  }
  return (
    <Box w={"full"}>
      {filesData && filesData.length > 0 ? (
        <HStack flexWrap={"wrap"} gap={1}>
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
            {filesData.map((item: FileDetailsType, index: number) => {
              return (
                <VStack
                  cursor="pointer"
                  key={index}
                  h="fit"
                  p="4"
                  onClick={() => {
                    setFilePreview({
                      filesModel: filesData,
                      activeIndex: index,
                    });
                  }}
                  _hover={{ opacity: 0.6 }}
                >
                  {/* <Image
                          w="16"
                          src={file}
                         
                        /> */}
                  <TbFileFilled size={48} color="blue" />
                  <Text textWrap="wrap" fontSize={{ base: "sm" }}>
                    {item?.fileName && item?.fileName?.length >= 15
                      ? item?.fileName.slice(0, 15)
                      : (item?.fileName ?? "Unkown")}
                  </Text>
                </VStack>
              );
            })}
          </Grid>
        </HStack>
      ) : (
        <Center h={"60vh"}>
          <VStack>
            <FaRegFolderOpen style={{ fontSize: 60, color: "orange" }} />

            <Text fontSize={16} fontWeight={500}>
              No Files
            </Text>
          </VStack>
        </Center>
      )}

      {filePreview.filesModel &&
        typeof filePreview.filesModel !== "boolean" && (
          <FilesPreviewModel
            files={filePreview.filesModel}
            activeIndex={filePreview.activeIndex ?? null}
            close={setFilePreview}
          />
        )}
    </Box>
  );
};

export default FilesTab;
