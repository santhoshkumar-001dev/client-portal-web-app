import { Button } from "@/components/ui/button";
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { Box, HStack, Image, Text } from "@chakra-ui/react";
import { useState } from "react";
import { AiOutlineRotateRight } from "react-icons/ai";
import { MdOutlineFullscreen, MdOutlineFullscreenExit } from "react-icons/md";
// import { RxRotateCounterClockwise } from "react-icons/rx";

const FilePreview = (props: any) => {
  const { close, data } = props;
  const [deg, setDeg] = useState("0deg");
  const [full, setFull] = useState(false);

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
    close((prev: any) => {
      return { ...prev, filePreview: false };
    });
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
          <Text>{data?.fileName ?? "Unkown"}</Text>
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
                  <AiOutlineRotateRight />
                </Button>
              </HStack>
              <br />
              <Image
                src={data?.url}
                fit={full ? "cover" : "contain"}
                h={full ? "fit" : "full"}
                w={full ? "100vw" : "full"}
                rotate={deg}
              />
              <br />
            </Box>
          ) : (
            <iframe src={data?.url} width={"100%"} height={"100vh"}></iframe>
          )}
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};

export default FilePreview;
