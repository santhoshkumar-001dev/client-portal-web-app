import { memo, useEffect, useState } from "react";
import { Badge, Box, HStack, Text, VStack } from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import SumPop from "./comps/SumPop";
import crmAxiosInstance from "@/lib/axios/crmAxiosInstance";
import { showErrorToast } from "@/utils/HelperFunctions";
import { PageLoader } from "@/components/PageLoader";
import TransTable from "./comps/TransTable";
import { GrDocumentPdf } from "react-icons/gr";
import { useBookingData } from "@/hooks/BookingDataProvider";
import type {
  BookingsTabData,
  PaymentDetailsType,
  PaymentTransectionType,
  TransectionTableDataType,
} from "@/utils/crmTypes";
import { LuHouse } from "react-icons/lu";
import PdfDownloadeModel from "./comps/PdfDownloadeModel";

export type FlatValuesTypes = {
  totalFlatValue: number;
  totalAgreementValue: number;
  totalAmountReceived: number;
  agreementBalanceAmount: number;
  totalBalanceAmount: number;
};

export const dataConstructing = (payArr: PaymentTransectionType[]) => {
  const tableArr: TransectionTableDataType[] = [];

  payArr?.forEach((item: PaymentTransectionType) => {
    item?.paymentDetails?.forEach((tran: PaymentDetailsType) => {
      const pushObj = {
        // common details
        // arrayIdx: i,
        // pureData: tran,
        totalBalancePayable: item?.balancePayable,
        balancePayable: tran["balancePayable"],
        bookingid: item?.bookingid,
        createdAt: item?.createdAt,
        currentAssignee: item?.currentAssignee,
        isScheduledPayment: item?.isScheduledPayment,
        paidBy: item?.paidBy,
        paidOn: item?.paidOn,
        paymentCount: item?.paymentCount,
        paymentStatus: item?.paymentStatus,
        paymentamount: item?.paymentamount,
        postSalesExec: item?.postSalesExec,
        receivedFrom: item?.receivedFrom,
        token: item?.token,
        totalCost: item?.totalCost,
        unitNo: item?.unitNo,
        project: item?.project,
        tallyNo: item?.tallyNo,
        paymentAddedBy: item?.paymentAddedBy,
        accountsApprovedBy: item?.accountsApprovedBy,
        accountsApprovedOn: item?.accountsApprovedOn,
        paymentAddedOn: item?.paymentAddedOn,
        // tallyDate: item?.tallyDate,

        // nested payments

        // 1. basic
        amount: tran["amount"],
        date: tran["date"],
        files: tran["fileDetails"],
        paymentReceiptFiles: item["paymentReceiptFiles"],
        type: tran["paymentType"],

        // 2. card
        bankName: tran["bankName"],
        cardNo: tran["cardNo"],
        invoiceNo: tran["invoiceNo"],
        nameOnCard: tran["nameOnCard"],
        typeOfCard: tran["typeOfCard"],

        // 3. cheque
        chequeDate: tran["chequeDate"],
        chequeGivenName: tran["chequeGivenName"],
        chequeNo: tran["chequeNo"],
        ddNo: tran["ddNo"],

        // 4. upi & online transefer
        referNo: tran["transactionReferenceNo"],
      };

      tableArr.push(pushObj);
    });
  });
  return tableArr;
};

export type TransectionControlType = {
  pageLoader: boolean;
  pdfDownloadModel: boolean;
};
const Transections = memo((props: { bookingData: BookingsTabData }) => {
  //* InComing Booking Data
  const { bookingData } = props;

  const { project, userBookingToken } = useBookingData();
  //* State Controls
  const [control, setControl] = useState<TransectionControlType>({
    pageLoader: true,
    pdfDownloadModel: false,
  });
  const [givenData, setGivenData] = useState<PaymentTransectionType[]>([]);

  const [transectionData, setTransectionData] = useState<
    TransectionTableDataType[]
  >([]);
  const [flatValues, setFlatValues] = useState<FlatValuesTypes>(
    {} as FlatValuesTypes,
  );

  useEffect(() => {
    getReqData();
  }, []);

  const getReqData = async () => {
    try {
      const unitNo = bookingData?.bookedUnitNumber;
      const path = `bookings/payments/${project}/${unitNo}`;
      const paymentsResponse = await crmAxiosInstance.get(path, {
        params: {
          bookingToken: userBookingToken,
        },
      });
      console.log("paymentsResponse: ", JSON.stringify(paymentsResponse));

      if (paymentsResponse?.status === 200) {
        const {
          allPayments,
          totalFlatValue,
          totalAgreementValue,
          totalAmountReceived,
          agreementBalanceAmount,
          totalBalanceAmount,
        } = paymentsResponse.data;

        setGivenData(allPayments);
        setFlatValues({
          totalFlatValue,
          totalAgreementValue,
          totalAmountReceived,
          agreementBalanceAmount,
          totalBalanceAmount,
        });
        setTransectionData(() => {
          return dataConstructing(allPayments);
        });
      }
    } catch (err) {
      showErrorToast(err);
    } finally {
      setControl((prev) => {
        return { ...prev, pageLoader: false };
      });
    }
  };

  useEffect(() => {
    if (givenData?.length) {
      setTransectionData(() => {
        const outData = dataConstructing(givenData);
        return outData;
      });
    }
  }, [givenData]);

  const pdfDownalodHandler = () => {
    setControl((prev) => {
      return { ...prev, pdfDownloadModel: true };
    });
  };

  if (control?.pageLoader) {
    return (
      <Box w={"full"} h={"full"}>
        <PageLoader />
      </Box>
    );
  }

  return (
    <VStack
      className="paymentTransections"
      w={"full"}
      h={"full"}
      overflow={"hidden"}
      mb={10}
    >
      {!givenData ? (
        <VStack w={"full"} h={"full"} justify={"center"} alignItems={"center"}>
          <Text color={"red"}>Data Not Found</Text>
        </VStack>
      ) : (
        <VStack w={"full"}>
          <HStack w={"full"} justify={"space-between"}>
            <HStack>
              <Text
                color={"green.600"}
                fontSize={{ base: "sm", sm: "md" }}
                fontWeight={"600"}
              >
                Transactions
              </Text>
              <Badge colorPalette={"green"}>
                <LuHouse /> Unit No {bookingData?.flat_number}
              </Badge>
            </HStack>

            <HStack>
              <Button
                size="xs"
                colorPalette={"yellow"}
                onClick={pdfDownalodHandler}
                cursor={"pointer"}
                px={"2"}
                fontWeight={"500"}
                spaceX={1}
              >
                <GrDocumentPdf size={25} />
                <Text>SOA</Text>
              </Button>
            </HStack>
          </HStack>
          <TransTable
            setControl={setControl}
            transectionData={transectionData}
          />
          <SumPop flatValues={flatValues} />

          {/* {control?.pdfDownloadModel ? (
            <FilesPreviewModel files={transectionData} close={setControl} />
          ) : null} */}

          {control?.pdfDownloadModel ? (
            <PdfDownloadeModel
              close={setControl}
              transectionData={transectionData}
            />
          ) : null}
        </VStack>
      )}
    </VStack>
  );
});

export default Transections;
