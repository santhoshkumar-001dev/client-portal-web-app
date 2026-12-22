import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { VStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { showErrorToast, timeStampToDate } from "@/utils/HelperFunctions";
import { PageLoader } from "@/components/PageLoader";
import axios from "axios";
import { useBookingData } from "@/hooks/BookingDataProvider";

const PdfDownloadeModel = (props: any) => {
  const { close, transectionData } = props;
  const { userBookingData } = useBookingData();
  const [actions, setActions] = useState<any>({
    generating: true,
    pdfData: null,
  });

  useEffect(() => {
    generatePdf();
  }, []);

  const generatePdf = async () => {
    try {
      const endpoint = `${
        import.meta.env.VITE_API_URL
      }/api/customer-app/statement-of-accounts/pdf`;

      let reqData = {
        costSheetTokenRef: userBookingData?.costSheetDocRef,
        project: userBookingData?.project,
        date: new Date().toLocaleDateString(),
        userName: userBookingData?.clientName,
        flatNo:
          userBookingData?.flat_number ?? userBookingData?.bookedUnitNumber,
        clientName: userBookingData?.clientName,
        paymentHistory: [],
      };

      const paymentHistory = transectionData
        ?.filter((d: any) => d.paymentStatus !== "Disapproved")
        .map((item: any, i: number) => {
          const tranNo =
            item?.cardNo ?? item?.referNo ?? item?.chequeNo ?? item?.invoiceNo;
          return {
            sNo: i + 1,
            date: timeStampToDate(item?.date, "date"),
            mode: item?.type,
            transactionNo: tranNo,
            amount: item?.amount,
            receiptNo: item?.tallyNo,
            // receiptDate: timeStampToDate(item?.tallyDate, "date"),
          };
        });

      reqData["paymentHistory"] = paymentHistory;

      const { data, status } = await axios.post(endpoint, reqData);

      if (status === 200) {
        setActions((prev: any) => {
          return { ...prev, generating: false, pdfData: data?.data };
        });
      }
    } catch (err) {
      showErrorToast(err);
    }
  };

  const modelcloseHandler = () => {
    close((prev: any) => {
      return { ...prev, pdfDownloadModel: false };
    });
  };
  return (
    <DialogRoot size={"full"} open={true}>
      <DialogContent
        w={"full"}
        h={"full"}
        className="crmApp"
        bgColor={"white"}
        _dark={{ bgColor: "black" }}
      >
        <DialogHeader p={{ base: "2", sm: "4" }}>
          <DialogTitle fontWeight={"600"} fontSize={{ base: "md", sm: "lg" }}>
            Statement of Accounts PDF
          </DialogTitle>
          <DialogCloseTrigger outline={"none"} onClick={modelcloseHandler} />
        </DialogHeader>
        <DialogBody w={"full"} h={"full"} overflow={"auto"}>
          <VStack
            w={"full"}
            h={"full"}
            align={"start"}
            justifyContent={"space-between"}
          >
            {actions?.generating ? (
              <PageLoader />
            ) : (
              <iframe
                src={actions?.pdfData}
                width={"100%"}
                height={"100%"}
                style={{ border: "none" }}
              ></iframe>
            )}
          </VStack>
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};
export default PdfDownloadeModel;
