import { useState } from "react";
import { Box, HStack, Span } from "@chakra-ui/react";
import { Grid, Image, Text, VStack } from "@chakra-ui/react";
import folderSvg from "@/assets/svg/folder.svg";
import FilesContainer from "./FilesContainer";
import FilePreview from "./FilePreview";
import { nanoid } from "@reduxjs/toolkit";
import crmAxiosInstance from "@/lib/axios/crmAxiosInstance";
import { showErrorToast } from "@/utils/HelperFunctions";
import { PageLoader } from "@/components/PageLoader";
import { useBookingData } from "@/hooks/BookingDataProvider";

export const Storage = () => {
  const { userBookingData, userBookingToken } = useBookingData();
  const [control, setControl] = useState({
    pageLoader: false,
    files: false,
    filePreview: false,
  });

  const [dirTree, setDirTree] = useState<any>(defaultTree);
  const [filePath, setFilePath] = useState("Root");

  const mainFolderHandler = async (name: string) => {
    try {
      setControl((prev) => {
        return { ...prev, pageLoader: true };
      });

      const currentPath = filePath + "/" + name;

      setFilePath(currentPath);

      let endPoint = "";

      if (name === "Booking Details") {
        endPoint = `bookings/files/booking-details/${userBookingToken}`;
      } else if (name === "Payment Details") {
        endPoint = `bookings/files/payment-details/${userBookingToken}`;
      } else if (name === "Agreement Details") {
        endPoint = `bookings/files/agreement-details/${userBookingToken}`;
      } else if (name === "Cancellation Details") {
        endPoint = `bookings/files/cancellation-details/${userBookingToken}`;
      } else if (name === "Uploaded Files") {
        endPoint = `bookings/files/uploaded-files/${userBookingToken}`;
      }

      const storageResponse = await crmAxiosInstance.get(endPoint, {
        params: { unitNo: userBookingData?.bookedUnitNumber },
      });
      console.log("storageResponse: ", storageResponse);

      if (storageResponse?.status === 200) {
        const tree = transformData(storageResponse?.data);
        const updatedDirTree = setNestedValueDynamic(
          dirTree,
          currentPath,
          tree
        );
        console.log("updatedDirTree: ", updatedDirTree);
        setDirTree(updatedDirTree);
        setControl((prev: any) => {
          return { ...prev, files: tree };
        });
        setControl((prev) => {
          return { ...prev, pageLoader: false };
        });
      }
    } catch (err) {
      showErrorToast(err);
      setControl((prev) => {
        return { ...prev, pageLoader: false };
      });
    }
  };

  const transformData = (data: any) => {
    const result = {};
    const processFolder = (folderData: any, parentDir: any) => {
      folderData.forEach((item: any) => {
        let key;
        if (item.type === "folder") {
          key = item.name;
          parentDir[key] = {
            type: "folder",
            dir: {},
            endpoint: item?.endpoint,
          };
          processFolder(item.files, parentDir[key].dir);
        } else {
          key = item?.fileName;
          parentDir[key] = {
            token: item.token,
            type: "file",
            ...item,
          };
        }
      });
    };
    processFolder(data, result);
    return { type: "folder", dir: result };
  };

  const setNestedValueDynamic = (obj: any, path: string, value: any) => {
    const parts = path.split("/");
    let current = obj;

    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];

      if (!current[part]) {
        current[part] = { type: "folder", dir: {} };
      }

      if (!current[part].dir) {
        throw new Error(`Invalid path: ${path}`);
      }

      current = current[part].dir;
    }

    const finalPart = parts[parts.length - 1];
    current[finalPart] = value;

    return obj;
  };

  return (
    <>
      {control?.pageLoader ? (
        <Box w={"full"} h={"full"}>
          <PageLoader />
        </Box>
      ) : (
        <>
          <HStack w={"full"} justifyContent={"end"} pt={"2"}>
            <Span
              color={"gray.800"}
              _dark={{ color: "gray.200" }}
              fontSize={"sm"}
              fontWeight={"normal"}
              me={{ base: "0", sm: "10" }}
            >
              [ Unit No - {userBookingData?.flat_number} ]
            </Span>
          </HStack>
          <Box w={"full"} h={"full"} overflow={"hidden"}>
            {control?.files ? (
              <FilesContainer
                data={control?.files}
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
                gap={"8"}
              >
                {Object.entries(dirTree["Root"].dir).map(([key]) => {
                  return (
                    <VStack
                      key={nanoid()}
                      onClick={() => mainFolderHandler(key)}
                    >
                      <Image
                        src={folderSvg}
                        alt="folder"
                        w={"30%"}
                        cursor={"pointer"}
                      />
                      <Text
                        fontSize={{ base: "xs", sm: "sm" }}
                        textAlign={"center"}
                        color={"gray.600"}
                        _dark={{ color: "gray.300" }}
                      >
                        {key}
                      </Text>
                    </VStack>
                  );
                })}
              </Grid>
            )}
          </Box>
          {control?.filePreview && (
            <FilePreview close={setControl} data={control?.filePreview} />
          )}
        </>
      )}
    </>
  );
};

// default tree structure
const defaultTree = {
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
