import type { CellClickedEvent, ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { useMemo, useState } from "react";
import { PaymentsCollection } from "./PaymentsCollection";
import { Box } from "@chakra-ui/react";
import { useColorModeValue } from "@/components/ui/color-mode";
import "ag-grid-community/styles/ag-grid.css"; // Core grid CSS
import "ag-grid-community/styles/ag-theme-quartz.css"; // Quartz theme CSS
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";
import type {
  NewCustomizePaymentType,
  NewSinglePaymentDetailsType,
  NewTableRowType,
} from "../../../utils/types";
import { useMobileDevice } from "@/hooks/useMobileDevies";

// data contricuting for show
export const dataConstructing = (payArr: NewCustomizePaymentType[]) => {
  const tableArr: NewTableRowType[] = [];
  payArr?.forEach((item: NewCustomizePaymentType) => {
    item?.paymentDetails?.forEach((tran: NewSinglePaymentDetailsType, i) => {
      const newPushObj: NewTableRowType = {
        arrayIdx: i,
        commonDetails: item,
        paymentDetails: tran,
      };
      tableArr.push(newPushObj);
    });
  });
  return tableArr;
};

const PaymentsTable = ({
  paymentsData,
  setOptions,
}: {
  paymentsData: NewCustomizePaymentType[];
  setOptions: any;
}) => {
  const AgTheme = useColorModeValue(
    "ag-theme-material",
    "ag-theme-material-dark"
  );

  const { isMobileView } = useMobileDevice();

  const [colDefs, setColDefs] = useState<ColDef[]>([]);
  const defaultColDef = useMemo(() => {
    return {
      filter: true,
      editable: false,
    };
  }, []);

  const conTableHeaders = () => {
    const columnArray: ColDef[] = [];
    const headerKeys: string[] = tableHeaderKeys["general"];
    headerKeys.forEach((key: string) => {
      const column = PaymentsCollection[key];
      if (isMobileView && column.pinned) {
        column.pinned = false;
      }
      columnArray.push(column);
    });
    setColDefs(columnArray);
  };

  const rowData = useMemo(() => {
    conTableHeaders();

    const formatedData = dataConstructing(paymentsData);
    return formatedData || [];
  }, [paymentsData]);

  // ======== AgGrid cofig  ============

  // table row click handler
  const onCellClicked = (e: CellClickedEvent) => {
    // setNotification(undefined)

    const { headerName } = e?.colDef;

    if (headerName === "Files") {
      // console.log(e?.data);
      const { fileDetails } = e?.data?.paymentDetails;
      if (fileDetails?.length) {
        setOptions((prev: any) => {
          return { ...prev, filesModel: fileDetails };
        });
      }
    }
  };

  return (
    <Box w="full" h="full">
      <div className={`${AgTheme} tableContainer`}>
        <AgGridReact
          rowData={rowData}
          columnDefs={colDefs}
          defaultColDef={defaultColDef}
          onCellClicked={onCellClicked}
          pagination={true}
          paginationPageSize={20}
        />
      </div>
    </Box>
  );
};

export default PaymentsTable;

const tableHeaderKeys: Record<string, string[]> = {
  general: [
    "count",
    "createdAt",
    "paidBy",
    "paidOn",
    "paymentType",
    "amount",
    "balancePayable",
    "bankName",
    "branchName",
    "tranNo",
    "chequeGivenName",
    "ddGivenName",
    "nameOnCard",
    "typeOfCard",
    "approvedOn",
    "approvedBy",
    "tallyNo",
    "receivedFrom",
    "paymentStatus",
    "files",
  ],
};
