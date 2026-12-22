import { Button } from "@/components/ui/button";
import { DialogBody, DialogCloseTrigger, DialogContent, DialogHeader, DialogRoot, DialogTitle, } from "@/components/ui/dialog";
import { Box, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { MdOutlineFullscreen, MdOutlineFullscreenExit } from "react-icons/md";
import { RxRotateCounterClockwise } from "react-icons/rx";

const SingleFilePreview = (props: any) => {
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

  const modelcloseHandler = () => {
    close((prev: any) => {
      const clone = { ...prev };
      clone.filePreview = false;
      return clone;
    });
  };
  return (
    <DialogRoot open={true} size="full" placement="center">
      <DialogContent
        w={"full"}
        h={"full"}
        overflow={"hidden"}
        _dark={{ bgColor: "black" }}
      >
        <DialogHeader p={{ base: "2", sm: "4" }}>
          <DialogTitle fontSize={{ base: "md", sm: "lg" }} fontWeight={"600"}>
            File
          </DialogTitle>
          <DialogCloseTrigger outline={"none"} onClick={modelcloseHandler} />
        </DialogHeader>
        <DialogBody w={"full"} h={"full"} overflow={"auto"}>
          <VStack p={"2"} w={"full"} h={"full"} gap={"6"} align={"start"}>
            <Text width={"full"}>{data?.name ?? "Unkown"}</Text>
            {data?.fileType?.split("/")[0] === "image" ? (
              <Box w={"full"} h={"full"} p={"4"}>
                <HStack w={"full"} justify={"end"}>
                  <Button
                    size={"xs"}
                    variant={"subtle"}
                    onClick={imageSizeHandler}
                  >
                    {full ? (
                      <MdOutlineFullscreenExit />
                    ) : (
                      <MdOutlineFullscreen />
                    )}
                  </Button>
                  <Button
                    size={"xs"}
                    variant={"subtle"}
                    onClick={rotateHandler}
                  >
                    <RxRotateCounterClockwise />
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
              <iframe
                src={data?.url}
                title="file Preview"
                width={"100%"}
                height={"100%"}
              ></iframe>
            )}
          </VStack>
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};

export default SingleFilePreview;
