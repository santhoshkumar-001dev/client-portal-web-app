import {
  AspectRatio,
  Carousel,
  Image,
} from "@chakra-ui/react";

// import banner1 from "../../../public/Home/banner1.jpg"; // ✅ import correctly
// import banner2 from "../../assets/images/Square-reference.jpg";
import { useEffect, useMemo, useState } from "react";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { useMobileDevice } from "@/hooks/useMobileDevies";
// import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const BannerFull = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const { bannerData } = useBookingData();

  const isMobile = useMemo(() => {
    if (windowWidth < 720) {
      return true;
    } else {
      return false;
    }
  }, [windowWidth]);

  // const resData = [
  //   { src: banner1, format: "portrait" },
  //   {
  //     src: banner2,
  //     format: "landscape",
  //   },
  //   {
  //     src: banner2,
  //     format: "landscape",
  //   },
  // ];

  const data = useMemo(() => {
    if (!bannerData || bannerData.length == 0) {
      return null;
    }
    const filterData = bannerData.filter((data) => {
      if (isMobile) {
        return data.layout == "Portrait";
      } else {
        return data.layout == "Landscape";
      }
    });

    return filterData;
  }, [isMobile, bannerData]);
  useEffect(() => {
    window.addEventListener("resize", () => setWindowWidth(window.innerWidth));

    return window.removeEventListener("resize", () => {});
  }, []);
  const { isMobileView } = useMobileDevice();

  if (!data) return null;

  return (
    <Carousel.Root
      slideCount={data.length}
      w={"full"}
      slidesPerPage={isMobileView ? 1 : 1}
      mx="auto"
      autoplay
      allowMouseDrag
    >
      {/* <HStack textStyle="sm" mb="4">
            <LuMouse /> <LuMoveHorizontal /> Click and drag to change slides
          </HStack> */}
      <Carousel.ItemGroup>
        {data.map((slide, index) => (
          <Carousel.Item key={index} index={index}>
            {isMobile ? (
              <AspectRatio ratio={1 / 1.75}>
                <Image
                  rounded="2xl"
                  src={slide.url}
                  alt={`banner ${index}`}
                  objectFit="cover"
                />
              </AspectRatio>
            ) : (
              <AspectRatio
                // ratio={9 / 16}
                ratio={16 / 3}
                // w={{ base: "auto", lg: "33vw" }}
              >
                <Image
                  rounded="2xl"
                  src={slide.url}
                  alt={`banner ${index}`}
                  objectFit="cover"
                />
              </AspectRatio>
            )}

            {/* <Box
                w="100%"
                h="300px"
                bg={"bg.info"}
                rounded="lg"
                fontSize="2.5rem"
              >
                {index + 1}
              </Box> */}
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>

      <Carousel.Control justifyContent="center" gap="4">
        {/* <Carousel.PrevTrigger asChild>
          <IconButton size="xs" variant="ghost">
            <LuChevronLeft />
          </IconButton>
        </Carousel.PrevTrigger> */}

        <Carousel.Indicators />

        {/* <Carousel.NextTrigger asChild>
          <IconButton size="xs" variant="ghost">
            <LuChevronRight />
          </IconButton>
        </Carousel.NextTrigger> */}
      </Carousel.Control>
    </Carousel.Root>
  );
};

// const BannerImage = ({ url, width }: { url: string; width: string }) => {
//   const [loading, setLoading] = useState<boolean>(true);

//   return (
//     <Skeleton height={"full"} w={width} loading={loading}>
//       <Image
//         fit={"contain"}
//         rounded={"lg"}
//         h={"fit"}
//         w="full"
//         src={url}
//         onLoad={() => setLoading(false)}
//         onError={() => setLoading(false)}
//       />
//     </Skeleton>
//   );
// };

export default BannerFull;
