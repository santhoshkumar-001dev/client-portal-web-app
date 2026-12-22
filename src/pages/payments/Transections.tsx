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
  PaymentTransectionType,
  TransectionTableDataType,
} from "@/utils/crmTypes";
import { LuHouse } from "react-icons/lu";
import PdfDownloadeModel from "./comps/PdfDownloadeModel";
import { dataConstructing } from "@/utils/dataConstructing";

export type FlatValuesTypes = {
  totalFlatValue: number;
  totalAgreementValue: number;
  totalAmountReceived: number;
  agreementBalanceAmount: number;
  totalBalanceAmount: number;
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
      {givenData.length === 0 ? (
        <VStack w="full" h="full" justify="center" alignItems="center">
          <Text color="red">Data Not Found</Text>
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

          {control.pdfDownloadModel && (
            <PdfDownloadeModel
              onClose={() =>
                setControl((prev) => ({
                  ...prev,
                  pdfDownloadModel: false,
                }))
              }
              bookingData={bookingData}
              transectionData={transectionData}
            />
          )}
        </VStack>
      )}
    </VStack>
  );
});

export default Transections;
