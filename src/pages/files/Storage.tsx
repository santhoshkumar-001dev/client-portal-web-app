import { useState } from "react";
import { Box, HStack, Span, Grid, Image, Text, VStack } from "@chakra-ui/react";
import crmAxiosInstance from "@/lib/axios/crmAxiosInstance";

import folderSvg from "@/assets/svg/folder.svg";
import FilesContainer from "./FilesContainer";
import FilePreview from "./FilePreview";

import { showErrorToast } from "@/utils/HelperFunctions";
import { PageLoader } from "@/components/PageLoader";
import { useBookingData } from "@/hooks/BookingDataProvider";

// ============================================
// Types
// ============================================

type StorageFile = {
  type: "file";
  fileName: string;
  token: string;
  [key: string]: unknown;
};

type StorageFolder = {
  type: "folder";
  dir: Record<string, StorageNode>;
  endpoint?: string;
};

type StorageNode = StorageFolder | StorageFile;

type StorageApiFile = {
  type: "file";
  fileName: string;
  token: string;
  [key: string]: unknown;
};

type StorageApiFolder = {
  type: "folder";
  name: string;
  files: StorageApiItem[];
  endpoint?: string;
};

type StorageApiItem = StorageApiFolder | StorageApiFile;

type StorageControl = {
  pageLoader: boolean;
  files: StorageFolder | false;
  filePreview: StorageFile | false;
};

type StorageTree = {
  Root: StorageFolder;
};

// ============================================
// Default Tree
// ============================================

const defaultTree: StorageTree = {
  Root: {
    type: "folder",
    dir: {
      "Booking Details": {
        type: "folder",
        dir: {},
      },
      "Payment Details": {
        type: "folder",
        dir: {},
      },
      "Agreement Details": {
        type: "folder",
        dir: {},
      },
      "Cancellation Details": {
        type: "folder",
        dir: {},
      },
      "Uploaded Files": {
        type: "folder",
        dir: {},
      },
    },
  },
};

// ============================================
// Component
// ============================================

export const Storage = () => {
  const { userBookingData, userBookingToken } = useBookingData();

  const [control, setControl] = useState<StorageControl>({
    pageLoader: false,
    files: false,
    filePreview: false,
  });

  const [dirTree, setDirTree] = useState<StorageTree>(defaultTree);
  const [filePath, setFilePath] = useState("Root");

  // ============================================
  // Transform API Data
  // ============================================

  const transformData = (data: StorageApiItem[]): StorageFolder => {
    const result: Record<string, StorageNode> = {};

    const processFolder = (
      folderData: StorageApiItem[],
      parentDir: Record<string, StorageNode>,
    ) => {
      folderData.forEach((item) => {
        if (item.type === "folder") {
          const folder: StorageFolder = {
            type: "folder",
            dir: {},
            endpoint: item.endpoint,
          };

          parentDir[item.name] = folder;

          processFolder(item.files ?? [], folder.dir);
        } else {
          parentDir[item.fileName] = {
            ...item,
            type: "file",
          };
        }
      });
    };

    processFolder(data, result);

    return {
      type: "folder",
      dir: result,
    };
  };

  // ============================================
  // Update Nested Directory
  // ============================================

  const setNestedValueDynamic = (
    obj: StorageTree,
    path: string,
    value: StorageFolder,
  ): StorageTree => {
    const parts = path.split("/");
    const updatedTree: StorageTree = structuredClone(obj);

    let current = updatedTree.Root;

    for (let i = 1; i < parts.length - 1; i++) {
      const part = parts[i];
      const existingNode = current.dir[part];

      if (!existingNode) {
        current.dir[part] = {
          type: "folder",
          dir: {},
        };
      }

      const nextNode = current.dir[part];

      if (nextNode.type !== "folder") {
        throw new Error(`Invalid path: ${path}`);
      }

      current = nextNode;
    }

    const finalPart = parts[parts.length - 1];

    current.dir[finalPart] = value;

    return updatedTree;
  };

  // ============================================
  // Main Folder Handler
  // ============================================

  const mainFolderHandler = async (name: string) => {
    try {
      setControl((prev) => ({
        ...prev,
        pageLoader: true,
      }));

      const currentPath = `${filePath}/${name}`;

      let endPoint = "";

      switch (name) {
        case "Booking Details":
          endPoint = `bookings/files/booking-details/${userBookingToken}`;
          break;

        case "Payment Details":
          endPoint = `bookings/files/payment-details/${userBookingToken}`;
          break;

        case "Agreement Details":
          endPoint = `bookings/files/agreement-details/${userBookingToken}`;
          break;

        case "Cancellation Details":
          endPoint = `bookings/files/cancellation-details/${userBookingToken}`;
          break;

        case "Uploaded Files":
          endPoint = `bookings/files/uploaded-files/${userBookingToken}`;
          break;

        default:
          throw new Error("Invalid folder selected");
      }

      const storageResponse = await crmAxiosInstance.get<StorageApiItem[]>(
        endPoint,
        {
          params: {
            unitNo: userBookingData?.[0]?.unit?.unitNumber,
          },
        },
      );

      if (storageResponse.status === 200) {
        const tree = transformData(storageResponse.data);

        setDirTree((prev) =>
          setNestedValueDynamic(prev, currentPath, tree),
        );

        setFilePath(currentPath);

        setControl((prev) => ({
          ...prev,
          files: tree,
          pageLoader: false,
        }));
      }
    } catch (err) {
      showErrorToast(err);

      setControl((prev) => ({
        ...prev,
        pageLoader: false,
      }));
    }
  };

  // ============================================
  // Render
  // ============================================

  return (
    <>
      {control.pageLoader ? (
        <Box w="full" h="full">
          <PageLoader />
        </Box>
      ) : (
        <>
          <HStack w="full" justifyContent="end" pt="2">
            <Span
              color="gray.800"
              _dark={{ color: "gray.200" }}
              fontSize="sm"
              fontWeight="normal"
              me={{ base: "0", sm: "10" }}
            >
              [ Unit No - {userBookingData?.[0]?.unit?.unitNumber ?? "-"} ]
            </Span>
          </HStack>

          <Box w="full" h="full" overflow="hidden">
            {control.files ? (
              <FilesContainer
                data={control.files}
                filePath={filePath}
                dirTree={dirTree}
                setControl={setControl}
                setFilePath={setFilePath}
                setDirTree={setDirTree}
                setNestedValueDynamic={setNestedValueDynamic}
                transformData={transformData}
              />
            ) : (
              <Grid
                gridTemplateColumns={{
                  base: "repeat(2,1fr)",
                  sm: "repeat(4,1fr)",
                  md: "repeat(5,1fr)",
                  lg: "repeat(6,1fr)",
                  xl: "repeat(7,1fr)",
                }}
                gap="8"
              >
                {Object.entries(dirTree.Root.dir).map(([key]) => (
                  <VStack
                    key={key}
                    cursor="pointer"
                    onClick={() => mainFolderHandler(key)}
                  >
                    <Image
                      src={folderSvg}
                      alt="folder"
                      w="30%"
                      cursor="pointer"
                    />

                    <Text
                      fontSize={{ base: "xs", sm: "sm" }}
                      textAlign="center"
                      color="gray.600"
                      _dark={{ color: "gray.300" }}
                    >
                      {key}
                    </Text>
                  </VStack>
                ))}
              </Grid>
            )}
          </Box>

          {control.filePreview && (
            <FilePreview
              close={setControl}
              data={control.filePreview}
            />
          )}
        </>
      )}
    </>
  );
};