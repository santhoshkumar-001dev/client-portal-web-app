import {
  memo,
  useCallback,
  useMemo,
  useState,
  type SetStateAction,
  type Dispatch,
} from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";
import { useTheme } from "next-themes";
import { TransectionCollection } from "./TransectionCollection";
import type {
  CellClickedEvent,
  ColDef,
  RowClassParams,
} from "ag-grid-community";
import { useMobileDevice } from "@/hooks/useMobileDevies";
import FilesPreviewModel from "@/components/FilesPreviewModel";
import ReceiptPreviewModel from "@/components/ReceiptPreviewModel";
import type { TransectionControlType } from "../Transections";
import type { TransectionTableDataType } from "@/utils/crmTypes";
import useNotificationState from "@/hooks/useNotificationState";

type TransTableType = {
  setControl: Dispatch<SetStateAction<TransectionControlType>>;
  transectionData: TransectionTableDataType[];
};
const TransTable = memo((props: TransTableType) => {
  const { notificationState } = useNotificationState();
  const { setControl, transectionData } = props;
  const { theme } = useTheme();
  const { isMobileView } = useMobileDevice();

  const [colDefs, setColDefs] = useState<ColDef[]>([]);
  const [actions, setActions] = useState({
    filesModel: false,
    receiptModel: false,
  });

  const conTableHeaders = () => {
    const columnArray: ColDef[] = [];
    const headerKeys: string[] = tableHeaderKeys["general"];

    headerKeys.forEach((key: string) => {
      const column = TransectionCollection[key];
      if (isMobileView && column.pinned) {
        column.pinned = false;
      }
      columnArray.push(column);
    });
    setColDefs(columnArray);
  };

  const bookingData = useMemo(() => {
    conTableHeaders();
    return transectionData || [];
  }, [transectionData]);

  const defaultColDef = useMemo(() => {
    return {
      filter: true,
      editable: false,
    };
  }, []);

  const onSelectionChanged = useCallback(() => {}, []);

  const onCellClicked = (e: CellClickedEvent) => {
    const { headerName } = e.colDef;

    if (headerName === "Files") {
      const { files } = e.data;
      if (files?.length) {
        setActions((prev) => {
          return { ...prev, filesModel: e?.data?.files };
        });
      }
    } else if (headerName === "Receipt") {
      const { paymentReceiptFiles } = e.data;
      if (paymentReceiptFiles?.length) {
        setActions((prev) => {
          return { ...prev, receiptModel: e?.data?.paymentReceiptFiles };
        });
      }
    } else {
      setControl((prev) => {
        return { ...prev, selectedItems: e?.data };
      });
    }
  };

  // show highlight based on the notification
  const getRowClass = useCallback(
    (params: RowClassParams<TransectionTableDataType>) => {
      if (notificationState) {
        return notificationState.paymentDocId === params.data?.token
          ? "highlight-row"
          : "";
      } else {
        return "";
      }
    },
    [notificationState],
  );
  return (
    <>
      <div
        className={`${
          theme === "dark" ? "ag-theme-material-dark" : "ag-theme-material"
        }  tableContainer `}
      >
        <AgGridReact
          rowData={bookingData}
          columnDefs={colDefs}
          defaultColDef={defaultColDef}
          onSelectionChanged={onSelectionChanged}
          onCellClicked={onCellClicked}
          domLayout="autoHeight"
          getRowClass={getRowClass}
        />
      </div>
      {actions?.filesModel && typeof actions?.filesModel !== "boolean" && (
        <FilesPreviewModel close={setActions} files={actions?.filesModel} />
      )}
      {actions?.receiptModel && (
        <ReceiptPreviewModel
          close={setActions}
          receipts={actions?.receiptModel}
        />
      )}
    </>
  );
});
export default TransTable;

const tableHeaderKeys: Record<
  string,
  (keyof TransectionTableDataType | "tranNo")[]
> = {
  general: [
    "paymentCount",
    "date",
    "type",
    "amount",
    "balancePayable",
    "bankName",
    "tranNo",
    "chequeGivenName",
    "nameOnCard",
    "typeOfCard",
    "files",
    "paymentReceiptFiles",
  ],
};
