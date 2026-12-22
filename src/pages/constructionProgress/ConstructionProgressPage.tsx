import {
  Box,
  Grid,
  GridItem,
  Heading,
  Image,
  Skeleton,
  EmptyState,
  Span,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import CarouselFilePreview from "./CarouselFilePreview";

import { motion } from "framer-motion";
import { PageLoader } from "@/components/PageLoader";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { LuImageOff } from "react-icons/lu";
import { showErrorToast } from "@/utils/HelperFunctions";
import { customerPortalAxiosInstance } from '@/lib/axios/crmAxiosInstance';
// import { EmptyState } from "@/components/ui/empty-state";

interface ProgressDataType {
  month: string;
  year: string;
  data: string[];
}
interface PreviewType {
  fileName: string;
  fileType: string;
  url: string[];
  activeI: number;
}
const ConstructionProgressPage = () => {
  // const MotionHeading = motion(Heading);
  // const MotionText = motion(Text);
  // const MotionGrid = motion(Grid);
  const { project } = useBookingData();
  const MotionBox = motion(Box);
  const [loading, setLoading] = useState<boolean>(true);
  const [preview, setPreview] = useState<PreviewType | boolean>(false);
  const [progressData, setProgressData] = useState<ProgressDataType[] | null>(
    null,
  );

  useEffect(() => {
    getProgressData();
  }, []);

  const getProgressData = async () => {
    setLoading(true);
    try {
      const response = await customerPortalAxiosInstance.get(
        "construction-progress",
        {
          params: {
            project,
            // project: 'Square',
          },
        },
      );
      // console.log("response: ", response);
      setProgressData(response.data.progressData);
    } catch (err) {
      // console.log(err);

      showErrorToast(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <MotionBox
      py={3}
      px={4}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <VStack w={"full"}>
        {progressData && progressData.length > 0 ? (
          progressData.map((data, idx) => {
            return (
              <VStack key={idx} alignItems={"flex-start"} w={"full"}>
                <Heading
                  fontSize={"xl"}
                  textTransform={"capitalize"}
                  fontStyle={"italic"}
                  fontWeight={500}
                >
                  {data.month} {data.year}
                </Heading>

                <Grid
                  templateColumns={{
                    base: "repeat(2,1fr)",
                    md: "repeat(3,1fr)",
                    lg: "repeat(4,1fr)",
                    xl: "repeat(5,1fr)",
                  }}
                  borderLeft={"3px solid "}
                  borderColor={"green.500"}
                  pl={5}
                  gridTemplateColumns={{
                    base: "repeat(1,1fr)",
                    sm: "repeat(2,1fr)",
                    md: "repeat(3,1fr)",
                    lg: "repeat(4,1fr)",
                    xl: "repeat(6,1fr)",
                  }}
                  alignContent={"start"}
                  gap={"4"}
                  w={"full"}
                  h={"fit"}
                >
                  {data.data.length > 0 ? (
                    data.data.map((src: string, idx: number) => {
                      return (
                        <GridImage
                          key={idx}
                          src={src}
                          setPreview={setPreview}
                          idx={idx}
                          data={data}
                        />
                      );
                    })
                  ) : (
                    <GridItem
                      colSpan={{
                        base: 2,
                        md: 3,
                        lg: 4,
                        xl: 5,
                      }}
                      my={4}
                    >
                      <Heading
                        fontSize={{ base: "md", md: "lg" }}
                        w={"full"}
                        fontWeight={500}
                      // fontFamily={'"Playfair Display", serif'}
                      >
                        Images will be{" "}
                        <Span color="green.600" fontWeight="500">
                          Uploaded soon
                        </Span>
                      </Heading>
                    </GridItem>
                  )}
                </Grid>
              </VStack>
            );
          })
        ) : (
          <EmptyState.Root size={"lg"}>
            <EmptyState.Content>
              <EmptyState.Indicator>
                <LuImageOff />
              </EmptyState.Indicator>
              <VStack textAlign="center">
                <EmptyState.Title>
                  Images Have not Uploaded Yet
                </EmptyState.Title>
                <EmptyState.Description color="green.600">
                  Please Check Later, Images will be Uploaded soon
                </EmptyState.Description>
              </VStack>
            </EmptyState.Content>
          </EmptyState.Root>
        )}
      </VStack>
      {preview && typeof preview !== "boolean" && (
        <CarouselFilePreview setPreview={setPreview} data={preview} />
      )}
    </MotionBox>
  );
};

export default ConstructionProgressPage;

const GridImage = ({
  src,
  setPreview,
  data,
  idx,
}: {
  src: any;
  setPreview: Dispatch<SetStateAction<PreviewType | boolean>>;
  data: ProgressDataType;
  idx: number;
}) => {
  const [skeletonLoading, setSkeletonLoading] = useState<boolean>(true);

  return (
    <Box
      bg="transparent"
      display="flex"
      rounded="2xl"
      overflow={"hidden"}
      alignItems="center"
      justifyContent="center"
      fontSize="2xl"
      transition={"300ms"}
      cursor={"pointer"}
      h={"fit"}
      // bgColor={"red.100"}
      _hover={{ scale: 1.02 }}
      onClick={() => {
        setPreview({
          fileName: `Progress ${data.month} ${data.year}`,
          fileType: `image/jpeg`,
          url: data.data,
          activeI: idx,
        });
      }}
    >
      <Skeleton
        width={"full"}
        height={{ base: skeletonLoading ? 200 : "fit", md: 150 }}
        loading={skeletonLoading}
      >
        <Image
          aspectRatio={12 / 9}
          src={src}
          alt={`progress ${idx}`}
          objectFit="cover"
          onLoad={() => setSkeletonLoading(false)}
          rounded="2xl"
          onError={() => setSkeletonLoading(false)}
        />
      </Skeleton>
    </Box>
  );
};