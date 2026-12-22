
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

import type {
  BookingsTabData,
  TransectionTableDataType,
} from "@/utils/crmTypes";

type PdfDownloadeModelProps = {
  onClose: () => void;
  bookingData: BookingsTabData;
  transectionData: TransectionTableDataType[];
};

type PdfDownloadState = {
  generating: boolean;
  pdfData: string | null;
};

type PaymentHistoryItem = {
  sNo: number;
  date: string;
  mode: string;
  transactionNo: string | number | null | undefined;
  amount: number;
  receiptNo: string | number | null | undefined;
};

type PdfRequestData = {
  costSheetTokenRef: string | undefined;
  project: string | undefined;
  date: string;
  userName: string | undefined;
  flatNo: string | undefined;
  clientName: string | undefined;
  paymentHistory: PaymentHistoryItem[];
};

type PdfResponse = {
  data: string;
};

const PdfDownloadeModel = ({
  onClose,
  bookingData,
  transectionData,
}: PdfDownloadeModelProps) => {
  const [actions, setActions] = useState<PdfDownloadState>({
    generating: true,
    pdfData: null,
  });

  useEffect(() => {
    const generatePdf = async () => {
      try {
        const endpoint = `${
          import.meta.env.VITE_API_URL
        }/api/customer-app/statement-of-accounts/pdf`;

        const paymentHistory: PaymentHistoryItem[] = transectionData
          .filter((item) => item.paymentStatus !== "Disapproved")
          .map((item, index) => {
            const transactionNo =
              item.cardNo ??
              item.referNo ??
              item.chequeNo ??
              item.invoiceNo;

            return {
              sNo: index + 1,
              date: timeStampToDate(item.date, "date"),
              mode: item.type,
              transactionNo,
              amount: item.amount,
              receiptNo: item.tallyNo,
            };
          });

        const reqData: PdfRequestData = {
          costSheetTokenRef: bookingData.costSheetDocRef,
          project: bookingData.project,
          date: new Date().toLocaleDateString(),
          userName: bookingData.clientName,
          flatNo:
            bookingData.flat_number ??
            bookingData.bookedUnitNumber,
          clientName: bookingData.clientName,
          paymentHistory,
        };

        const { data, status } = await axios.post<PdfResponse>(
          endpoint,
          reqData,
        );

        if (status === 200) {
          setActions({
            generating: false,
            pdfData: data.data,
          });
        }
      } catch (err) {
        showErrorToast(err);

        setActions({
          generating: false,
          pdfData: null,
        });
      }
    };

    void generatePdf();
  }, [bookingData, transectionData]);

  return (
    <DialogRoot
      size="full"
      open
      onOpenChange={(details) => {
        if (!details.open) {
          onClose();
        }
      }}
    >
      <DialogContent
        w="full"
        h="full"
        className="crmApp"
        bgColor="white"
        _dark={{ bgColor: "black" }}
      >
        <DialogHeader p={{ base: "2", sm: "4" }}>
          <DialogTitle
            fontWeight="600"
            fontSize={{ base: "md", sm: "lg" }}
          >
            Statement of Accounts PDF
          </DialogTitle>

          <DialogCloseTrigger
            outline="none"
            onClick={onClose}
          />
        </DialogHeader>

        <DialogBody w="full" h="full" overflow="auto">
          <VStack
            w="full"
            h="full"
            align="start"
            justifyContent="space-between"
          >
            {actions.generating ? (
              <PageLoader />
            ) : actions.pdfData ? (
              <iframe
                src={actions.pdfData}
                title="Statement of Accounts PDF"
                width="100%"
                height="100%"
                style={{ border: "none" }}
              />
            ) : null}
          </VStack>
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};

export default PdfDownloadeModel;
