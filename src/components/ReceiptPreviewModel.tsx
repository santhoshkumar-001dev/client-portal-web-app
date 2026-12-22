import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

const ReceiptPreviewModel = (props: any) => {
  const { close, receipts } = props;
  const [control, setControl] = useState<any>({ receiptPreview: null });

  const modelcloseHandler = () => {
    close((prev: any) => {
      return { ...prev, receiptModel: false };
    });
  };

  // const backBtnHandler = () => {
  //   setControl((prev: any) => {
  //     return { ...prev, receiptPreview: false };
  //   });
  // };

  useEffect(() => {
    if (receipts) {
      setControl((prev: any) => {
        return { ...prev, receiptPreview: receipts[0] };
      });
    }
  }, [receipts]);

  return (
    <DialogRoot open={true} size="full" placement="center">
      <DialogContent
        w={"full"}
        h={"full"}
        className="crmApp"
        overflow={"hidden"}
        _dark={{ bgColor: "black" }}
      >
        <DialogHeader p={{ base: "2", sm: "4" }}>
          <DialogTitle fontSize={{ base: "md", sm: "lg" }} fontWeight={"600"}>
            Payment Receipt
          </DialogTitle>
          <DialogCloseTrigger outline={"none"} onClick={modelcloseHandler} />
        </DialogHeader>

        <DialogBody w={"full"} h={"full"} overflow={"auto"}>
          {control?.receiptPreview ? (
            <VStack p={"2"} w={"full"} h={"full"} gap={"6"} align={"start"}>
              <HStack width={"full"}>
                <Text width={"full"}>
                  {control?.receiptPreview?.fileName ?? ""}
                </Text>
                {/* <Button
                  size={"xs"}
                  variant={"outline"}
                  onClick={backBtnHandler}
                  borderRadius={"md"}
                  bgColor={"transparent"}
                  color={"black"}
                  outline={"none"}
                  _dark={{ color: "white" }}
                >
                  <IoChevronBackOutline />
                  Back
                </Button> */}
              </HStack>

              {control?.receiptPreview?.fileType.split("/")[0] ===
              "image" ? null : (
                <iframe
                  src={control?.receiptPreview?.url}
                  title="file Preview"
                  width={"100%"}
                  height={"100%"}
                ></iframe>
              )}
            </VStack>
          ) : null}
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};
export default ReceiptPreviewModel;
