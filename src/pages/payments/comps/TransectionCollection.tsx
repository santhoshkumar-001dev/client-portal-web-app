import type { TransectionTableDataType } from "@/utils/crmTypes";
import {
  filterParams,
  formatIndianAmt,
  timeStampToDate,
} from "@/utils/HelperFunctions";
import { Badge, Button, Text } from "@chakra-ui/react";
import type { ColDef, ICellRendererParams, ValueGetterParams } from "ag-grid-community";

export const TransectionCollection: Record<
  string,
  ColDef<TransectionTableDataType>
> = {
  // createdAt: {
  //   headerName: "Created At",
  //   width: 140,
  //   filter: "agDateColumnFilter",
  //   filterParams: filterParams,
  //   valueGetter: (params: any) => {
  //     const ts = params?.data?.createdAt;
  //     if (!ts?.seconds) return null;
  //     return new Date(ts?.seconds * 1000);
  //   },
  //   cellRenderer: function (params: ICellRendererParams<
  //       TransectionTableDataType
  //     >) {
  //     const ts = params.data?.createdAt;
  //     if (ts) {
  //       if (typeof ts === "string") {
  //         return <p>{ts}</p>;
  //       } else {
  //         return <p>{timeStampToDate(ts, "date")}</p>;
  //       }
  //     } else {
  //       return <p>-</p>;
  //     }
  //   },
  // },
  paidBy: {
    field: "paidBy",
    headerName: "Paid By",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  paymentCount: {
    field: "paymentCount",
    headerName: "SNo",
    width: 80,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  postSalesExec: {
    field: "paymentAddedBy",
    headerName: "Request By",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  totalCost: {
    field: "totalCost",
    headerName: "Total Cost",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{formatIndianAmt(params?.value)}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  unitNo: {
    field: "unitNo",
    headerName: "Unit No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  amount: {
    field: "amount",
    headerName: "Paid Amount",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{formatIndianAmt(params?.value)}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  bankName: {
    field: "bankName",
    headerName: "Bank Name",
    width: 130,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  tranNo: {
    // field: "",
    headerName: "Card / Cheque / Ref / Invoice No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params?.data) {
        let number = "";
        if (params?.data?.cardNo) {
          number = params?.data?.cardNo;
        } else if (params?.data?.referNo) {
          number = params?.data?.referNo;
        } else if (params?.data?.chequeNo) {
          number = params?.data?.chequeNo;
        } else if (params?.data?.invoiceNo) {
          number = params?.data?.invoiceNo;
        }
        return <p>{number}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  cardNo: {
    field: "cardNo",
    headerName: "Card No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  invoiceNo: {
    field: "invoiceNo",
    headerName: "Invoice No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  nameOnCard: {
    field: "nameOnCard",
    headerName: "Name On Card",
    width: 160,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  typeOfCard: {
    field: "typeOfCard",
    headerName: "Type Of Card",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  chequeDate: {
    field: "chequeDate",
    headerName: "Cheque Date",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  chequeGivenName: {
    field: "chequeGivenName",
    headerName: "Cheque Given Name",
    width: 190,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  chequeNo: {
    field: "chequeNo",
    headerName: "Cheque No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  referNo: {
    field: "referNo",
    headerName: "Refer No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  date: {
    headerName: "Payment Date",
    width: 150,
    filter: "agDateColumnFilter",
    filterParams: filterParams,
    valueGetter: (params: ValueGetterParams<TransectionTableDataType>) => {
      const ts = params.data?.date;
      if (!ts?.seconds) return null;
      return new Date(ts.seconds * 1000);
    },
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      const ts = params?.data?.date;
      if (ts) {
        if (typeof ts === "string") {
          return <p>{ts}</p>;
        } else {
          return <p>{timeStampToDate(ts, "date")}</p>;
        }
      } else {
        return <p>-</p>;
      }
    },
  },
  type: {
    field: "type",
    headerName: "Payment Type",
    width: 150,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  tallyNo: {
    field: "tallyNo",
    headerName: "Tally No",
    width: 170,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params?.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  files: {
    field: "files",
    headerName: "Files",
    width: 100,
    pinned: "right",
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params?.value?.length) {
        return (
          <Button
            size={"xs"}
            borderRadius={"sm"}
            cursor={"pointer"}
            bgColor={"yellow.400"}
            color={"black"}
            outline={"none"}
            px={"4"}
            py={"1.5"}
            h={"fit"}
            mb={"1"}
          >
            <Text className="text">Files</Text>
          </Button>
        );
      } else {
        return <p>-</p>;
      }
    },
  },
  paymentReceiptFiles: {
    field: "paymentReceiptFiles",
    headerName: "Receipt",
    width: 110,
    pinned: "right",
    cellRenderer: (
      params: ICellRendererParams<
        TransectionTableDataType,
        TransectionTableDataType["paymentReceiptFiles"]
      >,
    ) => {
      if (params?.value?.length) {
        return (
          <Button
            size={"xs"}
            borderRadius={"sm"}
            cursor={"pointer"}
            bgColor={"green.100"}
            color={"black"}
            outline={"none"}
            px={"3"}
            py={"1.5"}
            h={"fit"}
            mb={"1"}
          >
            <Text className="text">Receipt</Text>
          </Button>
        );
      } else {
        return <p>-</p>;
      }
    },
  },
  receivedFrom: {
    field: "receivedFrom",
    headerName: "From",
    width: 90,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  currentAssignee: {
    field: "currentAssignee",
    headerName: "Assigne To",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  balancePayable: {
    field: "balancePayable",
    headerName: "Balance Payable",
    width: 170,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      const balance = params?.value ?? params?.data?.totalBalancePayable;
      if (balance) {
        return <p>{formatIndianAmt(balance)}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  isScheduledPayment: {
    field: "isScheduledPayment",
    headerName: "Is Scheduled",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params.value) {
        return <p>Yes</p>;
      } else {
        return <p>No</p>;
      }
    },
  },
  paymentStatus: {
    field: "paymentStatus",
    headerName: "Status",
    width: 110,
    pinned: "right",
    cellRenderer: function (params: ICellRendererParams<
        TransectionTableDataType>) {
      if (params?.value) {
        let colorPalette = "gray";
        if (["AWAITING PAYMENT APPROVAL"].includes(params?.value)) {
          colorPalette = "blue";
        } else if (
          ["PAYMENT APPROVED", "Approved", "Completed"].includes(params?.value)
        ) {
          colorPalette = "green";
        } else if (["Pending", "Disapproved"].includes(params?.value)) {
          colorPalette = "red";
        }
        return (
          <Badge colorPalette={colorPalette} fontWeight={"500"}>
            {params?.value}
          </Badge>
        );
      } else {
        return <p>-</p>;
      }
    },
  },
};
