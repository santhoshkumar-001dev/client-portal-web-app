import { Button } from "@/components/ui/button";
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { Box, Float, HStack, Icon, Image, Text } from "@chakra-ui/react";
import { useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { MdOutlineFullscreen, MdOutlineFullscreenExit } from "react-icons/md";
import { RxRotateCounterClockwise } from "react-icons/rx";

const CarouselFilePreview = (props: {
  setPreview: any;
  data: { fileName: string; fileType: string; url: string[]; activeI: number };
}) => {
  const { setPreview, data } = props;
  const [deg, setDeg] = useState("0deg");
  const [full, setFull] = useState(false);
  const [activeIndex, setActiveIndex] = useState(
    data.activeI ? data.activeI : 0
  );

  const rotateHandler = () => {
    setDeg((prev) => {
      if (prev === "0deg") return "90deg";
      if (prev === "90deg") return "180deg";
      if (prev === "180deg") return "270deg";
      if (prev === "270deg") return "0deg";
      return prev;
    });
  };

  const imageSizeHandler = () => {
    setFull((prev) => {
      return !prev;
    });
  };

  const modelCloseHandler = () => {
    setPreview(false);
  };

  const handleActiveImg = (dir: string) => {
    if (dir == "left" && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
    if (dir == "right" && activeIndex < data.url.length - 1) {
      setActiveIndex((prev) => prev + 1);
    }
  };
  return (
    <DialogRoot size={"full"} placement="center" open={true}>
      <DialogContent
        className="crmApp"
        w={"full"}
        h={"full"}
        _dark={{ bgColor: "black" }}
      >
        <DialogHeader p={{ base: "2", sm: "4" }}>
          <DialogTitle fontSize={{ base: "md", sm: "lg" }}>
            File Preview
          </DialogTitle>
          <DialogCloseTrigger
            outline={"none"}
            onClick={modelCloseHandler}
            borderRadius={"md"}
          />
        </DialogHeader>
        <DialogBody w={"full"} h={"full"} overflow={"auto"}>
          <HStack justifyContent={"space-between"}>
            <Text fontSize={14} fontWeight={500} textTransform={"capitalize"}>
              {data?.fileName ?? "Unkown"} - {activeIndex + 1}
            </Text>
          </HStack>
          <Float placement={"middle-start"} offsetX={10} zIndex={10} asChild>
            <Button
              variant={"surface"}
              disabled={activeIndex <= 0}
              onClick={() => handleActiveImg("left")}
              size={{ base: "xs", md: "md" }}
            >
              <Icon as={LuChevronLeft} />
            </Button>
          </Float>
          <Float placement={"middle-end"} offsetX={10} zIndex={10} asChild>
            <Button
              variant={"surface"}
              disabled={activeIndex >= data.url.length - 1}
              onClick={() => handleActiveImg("right")}
              size={{ base: "xs", md: "md" }}
            >
              <Icon as={LuChevronRight} />
            </Button>
          </Float>

          {data?.fileType.split("/")[0] === "image" ? (
            <Box w={"full"} h={"full"} p={"4"}>
              <HStack w={"full"} justify={"end"}>
                <Button
                  size={"xs"}
                  variant={"subtle"}
                  onClick={imageSizeHandler}
                >
                  {full ? <MdOutlineFullscreenExit /> : <MdOutlineFullscreen />}
                </Button>
                <Button size={"xs"} variant={"subtle"} onClick={rotateHandler}>
                  <RxRotateCounterClockwise />
                </Button>
              </HStack>
              <br />
              <Image
                src={data?.url[activeIndex]}
                fit={full ? "cover" : "contain"}
                h={full ? "fit" : "full"}
                w={full ? "100vw" : "full"}
                rotate={deg}
              />
              <br />
            </Box>
          ) : (
            <iframe
              src={data?.url[activeIndex]}
              width={"100%"}
              height={"100vh"}
            ></iframe>
          )}
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};

export default CarouselFilePreview;
