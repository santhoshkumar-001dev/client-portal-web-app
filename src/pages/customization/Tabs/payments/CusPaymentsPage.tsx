import { Box, VStack, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";

import type {
  NewCustomizePaymentType,
  CusRowType,
  FileDetailsType,
} from "../../utils/types";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { showErrorToast } from "@/utils/HelperFunctions";
import FilesPreviewModel from "@/components/FilesPreviewModel";
import { PageLoader } from "@/components/PageLoader";
import PaymentsTable from "./comps/PaymentsTable";
import type { ErrorToastType } from "@/utils/crmTypes";

const CusPaymentsPage = ({ data }: { data: CusRowType }) => {
  const [allPaymentsData, setAllPaymentsData] = useState<
    NewCustomizePaymentType[]
  >([]);

  const [control, setControl] = useState({
    pageLoader: true,
    pdfDownloadModel: false,
  });

  const [options, setOptions] = useState<{
    filesModel: boolean | FileDetailsType[];
  }>({
    filesModel: false,
  });

  // get payments
  const getReqData = async () => {
    setControl((prev) => {
      return { ...prev, pageLoader: true };
    });

    try {
      const path = `customization/${data?.token}/payments`;
      const paymentsResponse = await customerPortalAxiosInstance.get(path);

      // console.log(JSON.stringify(paymentsResponse));
      if (paymentsResponse.status === 200) {
        setAllPaymentsData(paymentsResponse?.data);
      }
    } catch (err) {
      showErrorToast(err as ErrorToastType);
    } finally {
      setControl((prev) => {
        return { ...prev, pageLoader: false };
      });
    }
  };

  useEffect(() => {
    getReqData();
  }, []);

  return (
    <Box className="crmApp" flex={1} display={"flex"}>
      {control?.pageLoader ? (
        <Box w="full" h="full">
          <PageLoader />
        </Box>
      ) : (
        <VStack className="paymentTransections" flex={1} w="full" h="full">
          {!allPaymentsData ? (
            <VStack w="full" h="full" justify="center" alignItems="center">
              <Text color="red">Data Not Found</Text>
            </VStack>
          ) : (
            <Box flex={1} w={"full"} height={"full"}>
              <PaymentsTable
                paymentsData={allPaymentsData}
                setOptions={setOptions}
              />
            </Box>
          )}

          {options.filesModel && typeof options.filesModel !== "boolean" && (
            <FilesPreviewModel close={setOptions} files={options.filesModel} />
          )}
        </VStack>
      )}
    </Box>
  );
};

export default CusPaymentsPage;
