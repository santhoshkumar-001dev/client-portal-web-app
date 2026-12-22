import { Badge, Button, Text } from "@chakra-ui/react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";
import type {
  ColDef,
  ICellRendererParams,
  ValueGetterParams,
} from "ag-grid-community";
import type { NewTableRowType } from "../../../utils/types";
import {
  timeStampToDate,
  formatIndianAmt,
  filterParams,
} from "@/utils/HelperFunctions";

export const convertDateString = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN");
};

export const PaymentsCollection: Record<string, ColDef<NewTableRowType>> = {
  count: {
    field: "commonDetails.paymentCount",
    headerName: "SNo",
    width: 120,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  createdAt: {
    headerName: "Created At",
    field: "commonDetails.paymentAddedOn",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<NewTableRowType>) {
      const time = params?.data?.commonDetails.paymentAddedOn;
      if (time) {
        if (typeof time === "string") {
          return <p>{convertDateString(time)}</p>;
        } else {
          return <p>{timeStampToDate(time, "date")}</p>;
        }
      } else {
        return <p>-</p>;
      }
    },
  },
  paidBy: {
    headerName: "Paid By",
    field: "commonDetails.paidBy",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params?.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  paidOn: {
    headerName: "Paid On",
    field: "paymentDetails.date",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<NewTableRowType>) {
      const time = params?.data?.paymentDetails.date;
      if (time) {
        if (typeof time === "string") {
          return <p>{convertDateString(time)}</p>;
        } else {
          return <p>{timeStampToDate(time, "date")}</p>;
        }
      } else {
        return <p>-</p>;
      }
    },
  },

  // totalCost: {
  //   field: "totalCost",
  //   headerName: "Total Cost",
  //   width: 140,
  //   cellRenderer: function (params: ICellRendererParams) {
  //     if (params.value) {
  //       return <p>{formatIndianAmt(params?.value)}</p>;
  //     } else {
  //       return <p>-</p>;
  //     }
  //   },
  // },
  // unitNo: {
  //   field: "unitNo",
  //   headerName: "Unit No",
  //   width: 140,
  //   cellRenderer: function (params: ICellRendererParams) {
  //     if (params.value) {
  //       return <p>{params?.value}</p>;
  //     } else {
  //       return <p>-</p>;
  //     }
  //   },
  // },
  amount: {
    headerName: "Paid Amount",
    field: "paymentDetails.amount",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{formatIndianAmt(params?.value)}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  bankName: {
    field: "paymentDetails.bankName",
    headerName: "Bank Name",
    width: 130,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  branchName: {
    field: "paymentDetails.branchName",
    headerName: "Branch Name",
    width: 130,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  tranNo: {
    // field: "",
    headerName: "Card/Cheque/DD/Ref/Invoice No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams<NewTableRowType>) {
      let number = null;
      if (params?.data?.paymentDetails.cardNo) {
        number = params?.data?.paymentDetails.cardNo;
      } else if (params?.data?.paymentDetails.referNo) {
        number = params?.data?.paymentDetails.referNo;
      } else if (params?.data?.paymentDetails.chequeNo) {
        number = params?.data?.paymentDetails.chequeNo;
      } else if (params?.data?.paymentDetails.invoiceNo) {
        number = params?.data?.paymentDetails.invoiceNo;
      } else if (params?.data?.paymentDetails.ddNo) {
        number = params?.data?.paymentDetails.ddNo;
      }
      if (number) {
        return <p>{number}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  cardNo: {
    field: "paymentDetails.cardNo",
    headerName: "Card No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  invoiceNo: {
    field: "paymentDetails.invoiceNo",
    headerName: "Invoice No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  nameOnCard: {
    field: "paymentDetails.nameOnCard",
    headerName: "Name On Card",
    width: 160,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  typeOfCard: {
    field: "paymentDetails.typeOfCard",
    headerName: "Type Of Card",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  chequeDate: {
    field: "paymentDetails.chequeDate",
    headerName: "Cheque Date",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  chequeGivenName: {
    field: "paymentDetails.chequeGivenName",
    headerName: "Cheque Given Name",
    width: 190,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  chequeNo: {
    field: "paymentDetails.chequeNo",
    headerName: "Cheque No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  ddNo: {
    field: "paymentDetails.ddNo",
    headerName: "DD No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  ddGivenName: {
    field: "paymentDetails.ddGivenName",
    headerName: "DD Given Name",
    width: 190,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  ddDate: {
    field: "paymentDetails.ddDate",
    headerName: "DD Date",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  referNo: {
    field: "paymentDetails.transactionReferenceNo",
    headerName: "Refer No",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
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
    valueGetter: (params: ValueGetterParams) => {
      const ts = params.data?.date;
      if (!ts?.seconds) return null;
      return new Date(ts.seconds * 1000);
    },
    cellRenderer: function (params: ICellRendererParams) {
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
  paymentType: {
    field: "paymentDetails.paymentType",
    headerName: "Payment Type",
    width: 150,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  tallyNo: {
    field: "commonDetails.tallyNo",
    headerName: "Tally No",
    width: 170,
    cellRenderer: function (params: ICellRendererParams) {
      if (params?.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  raisedBy: {
    headerName: "Raised By",
    field: "commonDetails.paymentAddedBy",
    width: 130,
    cellRenderer: function (params: ICellRendererParams) {
      const value = params?.data?.paymentAddedBy;
      if (value) {
        return <p>{value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  raisedOn: {
    field: "commonDetails.paymentAddedOn",
    headerName: "Raised Date",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      const date = params?.data?.paymentAddedOn;
      if (date) {
        if (typeof date === "string") {
          return <p>{date}</p>;
        } else {
          return <p>{timeStampToDate(date, "date")}</p>;
        }
      } else {
        return <p>-</p>;
      }
    },
  },
  approvedBy: {
    field: "commonDetails.accountsApprovedBy",
    headerName: "Approved By",
    width: 150,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  approvedOn: {
    field: "commonDetails.accountsApprovedOn",
    headerName: "Approved On",
    width: 150,
    cellRenderer: function (params: ICellRendererParams) {
      const date = params?.value;
      if (date) {
        if (typeof date === "string") {
          return <p>{convertDateString(date)}</p>;
        } else {
          return <p>{timeStampToDate(date, "date")}</p>;
        }
      } else {
        return <p>-</p>;
      }
    },
  },
  files: {
    field: "paymentDetails.fileDetails",
    headerName: "Files",
    width: 100,
    pinned: "right",
    cellRenderer: function (params: ICellRendererParams) {
      if (params?.value?.length) {
        return (
          <Button
            size="xs"
            borderRadius="sm"
            cursor="pointer"
            bgColor="yellow.400"
            color="black"
            outline="none"
            px="4"
            py="1.5"
            h="fit"
            mb="1"
          >
            <Text className="text">Files</Text>
          </Button>
        );
      } else {
        return <p>-</p>;
      }
    },
  },
  receivedFrom: {
    field: "commonDetails.receivedFrom",
    headerName: "From",
    width: 90,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  currentAssignee: {
    field: "commonDetails.currentAssignee",
    headerName: "Assigne To",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>{params?.value}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  balancePayable: {
    field: "paymentDetails.balancePayable",
    headerName: "Balance Payable",
    width: 170,
    cellRenderer: function (params: ICellRendererParams) {
      const balance = params?.value ?? params?.data?.totalBalancePayable;
      if (balance) {
        return <p>{formatIndianAmt(balance)}</p>;
      } else {
        return <p>-</p>;
      }
    },
  },
  isScheduledPayment: {
    field: "commonDetails.isScheduledPayment",
    headerName: "Is Scheduled",
    width: 140,
    cellRenderer: function (params: ICellRendererParams) {
      if (params.value) {
        return <p>Yes</p>;
      } else {
        return <p>No</p>;
      }
    },
  },
  paymentStatus: {
    field: "commonDetails.paymentStatus",
    headerName: "Status",
    width: 110,
    pinned: "right",
    cellRenderer: function (params: ICellRendererParams) {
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
          <Badge colorPalette={colorPalette} fontWeight="500">
            {params?.value}
          </Badge>
        );
      } else {
        return <p>-</p>;
      }
    },
  },
};
