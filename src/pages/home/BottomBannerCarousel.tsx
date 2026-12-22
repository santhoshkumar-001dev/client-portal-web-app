// import { type Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  // Box,
  Image,
  AspectRatio,
  Carousel,
  IconButton,
} from "@chakra-ui/react";

import banner1 from "../../../public/Home/banner1.jpg"; // ✅ import correctly
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useMobileDevice } from "@/hooks/useMobileDevies";

const BottomBannerCarousel = () => {
  // * Settings for Slider Carousel Component
  // const settings: Settings = {
  //   centerMode: true,
  //   infinite: true,
  //   centerPadding: "0px",
  //   slidesToShow: 3,
  //   speed: 500,
  //   dots: false,
  //   arrows: false,
  //   autoplay: true,
  //   autoplaySpeed: 5000,
  //   responsive: [
  //     {
  //       breakpoint: 1024,
  //       settings: { slidesToShow: 3, infinite: true, dots: true },
  //     },
  //     {
  //       breakpoint: 600,
  //       settings: { slidesToShow: 2, slidesToScroll: 2, initialSlide: 2 },
  //     },
  //     {
  //       breakpoint: 400,
  //       settings: { slidesToShow: 1, slidesToScroll: 1 },
  //     },
  //   ],
  // };

  // TODO:Create Fetch Function Here (Or) import it from the Context
  const slides = [
    {
      src: "https://www.sidharthhousing.in/wp-content/uploads/2022/11/3.jpg",
    },
    {
      src: "https://www.sidharthhousing.in/wp-content/uploads/2022/11/2.jpg",
    },
    {
      src: "https://www.sidharthhousing.in/wp-content/uploads/2025/03/1920x1080.jpg",
    },
    {
      src: "https://www.sidharthhousing.in/wp-content/uploads/2025/03/WhatsApp-Image-2025-03-04-at-5.08.59-AM.jpeg",
    },
    {
      src: banner1,
    },
    // const slides = [
    //   {
    //      src: banner1,
    //   },
    //   {
    // src: banner1,
    //   },
    //   {
    //       src: banner1,
    //   },
    //   {
    // src: banner1,
    //   },
    //   {
    //     src: banner1,
    //   },
  ];

  const { isMobileView } = useMobileDevice();

  return (
    <Carousel.Root
      slideCount={slides.length}
      w={"full"}
      slidesPerPage={isMobileView ? 1 : 3}
      mx="auto"
      autoplay={{ delay: 2000 }}
      slidesPerMove={1}
      allowMouseDrag
    >
      {/* <HStack textStyle="sm" mb="4">
          <LuMouse /> <LuMoveHorizontal /> Click and drag to change slides
        </HStack> */}
      <Carousel.ItemGroup>
        {slides.map((slide, index) => (
          <Carousel.Item key={index} index={index}>
            <AspectRatio
              // ratio={9 / 16}
              ratio={5 / 3}
              // w={{ base: "auto", lg: "33vw" }}
            >
              <Image
                rounded="2xl"
                src={slide.src}
                alt={`banner ${index}`}
                objectFit="cover"
              />
            </AspectRatio>
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>

      <Carousel.Control justifyContent="center" gap="4">
        <Carousel.PrevTrigger asChild>
          <IconButton size="xs" variant="ghost">
            <LuChevronLeft />
          </IconButton>
        </Carousel.PrevTrigger>

        <Carousel.Indicators />

        <Carousel.NextTrigger asChild>
          <IconButton size="xs" variant="ghost">
            <LuChevronRight />
          </IconButton>
        </Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel.Root>
  );
  // * ======== Old Banner Component with slider package ===========
  // return (
  //   <div
  //     className="slider-container center-slider"
  //     style={{ width: "100%", margin: "auto", overflowY: "visible" }}
  //   >
  //     <Slider {...settings}>
  //       {slides.map((slide, idx) => (
  //         <Box
  //           key={idx}
  //           bg="transparent"
  //           display="flex"
  //           alignItems="center"
  //           justifyContent="center"
  //           fontSize="2xl"
  //           // w={400}
  //           borderRadius="md"
  //         >
  //           {/* <AspectRatio ratio={9 / 16} w="100%">
  //             <Image
  //               rounded="2xl"
  //               src={slide.src}
  //               alt={`banner ${idx}`}
  //               objectFit="cover"
  //             />
  //           </AspectRatio> */}
  //           <AspectRatio
  //             // ratio={9 / 16}
  //             ratio={16 / 9}
  //             w={{ base: "auto", lg: "33vw" }}
  //           >
  //             <Image
  //               rounded="2xl"
  //               src={slide.src}
  //               alt={`banner ${idx}`}
  //               objectFit="cover"
  //             />
  //           </AspectRatio>

  //           {/* <Image
  //             rounded="2xl"
  //             src={slide.src}
  //             w={"100%"}
  //             alt={`banner ${idx}`}
  //           /> */}
  //         </Box>
  //       ))}
  //     </Slider>
  //   </div>
  // );
};

export default BottomBannerCarousel;
