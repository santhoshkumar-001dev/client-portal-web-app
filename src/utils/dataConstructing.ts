
import type {
  PaymentDetailsType,
  PaymentTransectionType,
  TransectionTableDataType,
} from "@/utils/crmTypes";

export const dataConstructing = (
  payArr: PaymentTransectionType[],
): TransectionTableDataType[] => {
  const tableArr: TransectionTableDataType[] = [];

  payArr?.forEach((item: PaymentTransectionType) => {
    item?.paymentDetails?.forEach((tran: PaymentDetailsType) => {
      const pushObj = {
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

        amount: tran["amount"],
        date: tran["date"],
        files: tran["fileDetails"],
        paymentReceiptFiles: item["paymentReceiptFiles"],
        type: tran["paymentType"],

        bankName: tran["bankName"],
        cardNo: tran["cardNo"],
        invoiceNo: tran["invoiceNo"],
        nameOnCard: tran["nameOnCard"],
        typeOfCard: tran["typeOfCard"],

        chequeDate: tran["chequeDate"],
        chequeGivenName: tran["chequeGivenName"],
        chequeNo: tran["chequeNo"],
        ddNo: tran["ddNo"],

        referNo: tran["transactionReferenceNo"],
      };

      tableArr.push(pushObj);
    });
  });

  return tableArr;
};
