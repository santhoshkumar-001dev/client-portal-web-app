import FileSvg from "@/assets/svg/file.svg";
import folderSvg from "@/assets/svg/folder.svg";
import { useEffect, useState } from "react";
import { Box, VStack, Flex, Table, HStack, Text } from "@chakra-ui/react";
import PathBread from "./PathBread";
import { showErrorToast, timeStampToDate } from "@/utils/HelperFunctions";
import crmAxiosInstance from "@/lib/axios/crmAxiosInstance";
import { PageLoader } from "@/components/PageLoader";

const FilesContainer = (props: any) => {
  const {
    data,
    dirTree,
    filePath,
    setDirTree,
    setControl,
    setFilePath,
    setNestedValueDynamic,
    transformData,
  } = props;
  const [fileDetails, setFileDetails] = useState<any>({});
  const [actions, setActions] = useState({
    pageloading: true,
    emailBtnShow: false,
  });

  useEffect(() => {
    getFiles();
  }, [data]);

  const getFiles = async () => {
    try {
      setFileDetails(() => {
        return data?.dir;
      });
    } catch (err) {
      showErrorToast(err);
      setFileDetails({});
    } finally {
      setActions((prev: any) => {
        return { ...prev, pageloading: false };
      });
    }
  };

  const rows = Object.entries(fileDetails).map(
    ([key, value]: any[], index: number) => (
      <Table.Row key={index} textWrap={"nowrap"} cursor={"pointer"}>
        <Table.Cell onClick={() => fileHandler(key, value)}>
          <Flex gap="2" align="center">
            {value?.type === "file" ? (
              <>
                <img src={FileSvg} alt="file" className="icon" />
                <span>{key}</span>
              </>
            ) : (
              <>
                <img src={folderSvg} className="icon" />
                <span>{key}</span>
              </>
            )}
          </Flex>
        </Table.Cell>
        <Table.Cell onClick={() => fileHandler(key, value)}>
          {value?.generatedBy ?? value?.uploadedBy ?? "-"}
        </Table.Cell>
        <Table.Cell onClick={() => fileHandler(key, value)}>
          {value.generatedOn
            ? timeStampToDate(value.generatedOn, "date")
            : value?.uploadedAt
            ? timeStampToDate(value?.uploadedAt, "date")
            : "-"}
        </Table.Cell>
      </Table.Row>
    )
  );

  const fileHandler = async (key: any, value: any) => {
    if (value?.type === "file") {
      setControl((prev: any) => {
        return { ...prev, filePreview: value };
      });
    } else {
      const currentPath = filePath + "/" + `${key}`;
      setFilePath(currentPath);

      if (Object.keys(value?.dir)?.length) {
        setFileDetails(value?.dir);
      } else {
        setActions((prev) => {
          return { ...prev, pageloading: true };
        });

        const endPoint = `bookings/files/${value?.endpoint}`;
        const folderResponse = await crmAxiosInstance.get(endPoint);

        if (folderResponse?.status === 200) {
          const folderData = transformData(folderResponse?.data);
          const updatedTree = setNestedValueDynamic(
            dirTree,
            currentPath,
            folderData
          );
          setFileDetails(folderData?.dir);
          setDirTree(updatedTree);
        } else if (folderResponse?.status === 204) {
          const dummyData = {
            type: "folder",
            dir: {},
          };
          const updatedTree = setNestedValueDynamic(
            dirTree,
            currentPath,
            dummyData
          );
          setFileDetails(dummyData?.dir);
          setDirTree(updatedTree);
        }
        setActions((prev) => {
          return { ...prev, pageloading: false };
        });
      }
    }
  };

  const pathChangeHandler = (path: string) => {
    if (path.split("/").length === 1) {
      setControl((prev: any) => {
        return { ...prev, files: false };
      });
    } else {
      const getExactfiles = getNestedValues(dirTree, path);
      setFileDetails(getExactfiles?.dir);
    }
    setFilePath(path);
  };

  const getNestedValues = (obj: any, path: any) => {
    return path.split("/").reduce((acc: any, key: any) => {
      if (
        acc &&
        typeof acc === "object" &&
        acc.dir &&
        acc.dir.hasOwnProperty(key)
      ) {
        return acc.dir[key];
      } else if (acc && typeof acc === "object" && acc.hasOwnProperty(key)) {
        return acc[key];
      } else {
        return undefined;
      }
    }, obj);
  };

  return (
    <>
      {actions?.pageloading ? (
        <Box w={"full"} h={"full"} overflow={"hidden"}>
          <PageLoader />
        </Box>
      ) : (
        <VStack
          w={"full"}
          h={"full"}
          align={"start"}
          p={{ base: "0", sm: "6" }}
          pt={{ base: "2", sm: "2" }}
        >
          <HStack
            w={"full"}
            justify={"space-between"}
            overflowX={"auto"}
            overflowY={"hidden"}
          >
            <PathBread
              filePath={filePath}
              pathChangeHandler={pathChangeHandler}
            />
          </HStack>

          {Object.keys(fileDetails)?.length ? (
            <Box h={"full"} w={"full"} overflow={"auto"}>
              <Table.Root
                stickyHeader
                fontSize={{ base: "xs", sm: "sm" }}
                _dark={{ color: "gray.400" }}
              >
                <Table.Header>
                  <Table.Row textWrap={"nowrap"}>
                    <Table.ColumnHeader _dark={{ color: "gray.200" }}>
                      Name
                    </Table.ColumnHeader>
                    <Table.ColumnHeader _dark={{ color: "gray.200" }}>
                      User By
                    </Table.ColumnHeader>
                    <Table.ColumnHeader _dark={{ color: "gray.200" }}>
                      Date On
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>{rows}</Table.Body>
              </Table.Root>
            </Box>
          ) : (
            <VStack w={"full"} h={"full"} justifyContent={"center"}>
              <Text fontSize={{ base: "xs", sm: "sm" }}>No Files Found !</Text>
            </VStack>
          )}
        </VStack>
      )}
    </>
  );
};

export default FilesContainer;
