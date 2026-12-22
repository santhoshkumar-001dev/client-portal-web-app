export type CusRowType = {
  message: string;
  createdAt: string;
  status: "Requested" | "Pending" | "Cancelled" | "Completed";
  token: string;
  completionDate?: Date;
  refunded?: boolean;
  files: FileDetailsType[];
  unitNumber: string;
  bookingId: string;
  clientDetails: {
    name: string;
    emailId: string;
    phoneNo: string;
  };
  forwarded: boolean;
  project: string;
  isInitialPaymentReceived: boolean;
  totalEstimatedCost: null | number;
};

export type FileDetailsType = {
  fileName?: string;
  fileSize?: string;
  url?: string;
  uploadedAt?: TimeStamp;
  fileType?: string;
  uploadedBy?: string;
  token?: string;
  generatedBy?: string;
  generatedOn?: TimeStamp;
  mailSentOn?: TimeStamp;
  fileUrl?: string;
  name?: string;
  type?: string;
  raisedOn?: TimeStamp;
  raisedBy?: string;
};

export type TimeStamp = {
  seconds: number;
  nanoseconds: number;
};

export interface PaymentRowRecord {
  accountsApprovedBy: string;
  accountsApprovedOn: TimeStamp;
  accountsModifiedOn: TimeStamp;
  amount: number;
  bankName: string;
  bookingId: string;
  ddGivenName: string;
  nameOnCard: string;
  branchName: string;
  cardNo: string;
  chequeGivenName: string;
  chequeNo: string;
  contact: number;
  createdAt: TimeStamp;
  currentAssignee: string;
  date: TimeStamp;
  ddNo: string;
  initialPayment: boolean;
  invoiceNo: string;
  isScheduledPayment: boolean;
  mail: string;
  paidBy: string;
  paidOn: TimeStamp;
  paymentAddedBy: string;
  paymentAddedOn: TimeStamp;
  paymentAmount: number;
  paymentCount: number;
  paymentDetails: PaymentDetailsType;
  paymentReceiptFiles: Array<Record<string, any>>; // adjust if you know structure
  paymentStatus: string;
  project: string;
  receivedFrom: string;
  tallyNo: string;
  token: string;
  type: string;
  typeOfCard: string;
  unitNo: string;
  unitOn: number;
  files: FileDetailsType[];
}

export type PaymentDetailsType = {
  amount: number;
  paymentType: string;
  balancePayable: number;
  bankName: string;
  transactionReferenceNo: string;
  fileDetails: {
    fileName: string;
    fileSize: string;
    url: string;
    uploadedAt: TimeStamp;
    fileType: string;
    uploadedBy: string;
  }[];
  date: TimeStamp;
  cardNo: string;
  invoiceNo: string;
  nameOnCard: string;
  typeOfCard: string;
  chequeDate: TimeStamp;
  chequeGivenName: string;
  chequeNo: string;
  ddNo: string;
  branchName: string;
  ddGivenName: string;
  ddDate: TimeStamp;
};

export type CustomizePaymentType = {
  unitNo: string;
  contact: number;
  paymentStatus: string;
  paymentAmount: number;
  paymentAddedOn: TimeStamp;
  currentAssignee: string;
  accountsModifiedOn: TimeStamp;
  bookingId: string;
  mail: string;
  receivedFrom: string;
  isScheduledPayment: boolean;
  project: string;
  paymentCount: number;
  paidBy: string;
  paymentAddedBy: string;
  unitOn: number;
  token: string;
  createdAt: TimeStamp;
  paidOn: TimeStamp;
  tallyNo: string;
  accountsApprovedBy: string;
  accountsApprovedOn: TimeStamp;
  paymentReceiptFiles?: any;
  paymentDetails: PaymentDetailsType;
  customizationId: string;
};

export type CustomizeTransectionTableDataType = {
  totalBalancePayable: number;
  balancePayable: number;
  bookingid: string;
  currentAssignee: string;
  isScheduledPayment: boolean;
  paidBy: string;
  paymentCount: number;
  paymentStatus: string;
  paymentamount: number;
  postSalesExec: string;
  receivedFrom: string;
  token: string;
  totalCost: number;
  unitNo: number;
  project: string;
  paymentAddedBy: string;
  paymentAddedOn: TimeStamp;
  amount: number;
  date: TimeStamp;
  files: {
    fileName: string;
    fileSize: string;
    url: string;
    uploadedAt: TimeStamp;
    fileType: string;
    uploadedBy: string;
  }[];
  type: string;
  bankName: string;
  referNo: string;
  cardNo: string;
  chequeNo: string;
  ddNo: string;
  invoiceNo: string;
  tallyNo: string;
};

export interface CustomizationChatType {
  createdAt: string;
  fileDetails: ChatFileDetailsType[];
  message: string;
  token: string;
  type: string;
  userName: string;
  userType: string;
  pinnedChatToken?: string;
  reply?: boolean;
  chatSegment?: "CRM_CUSTOMER" | "CRM_CSM" | "CSM_ENGINEERING" | "LOGS";
}

export interface ChatFileDetailsType {
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
  uploadedBy: string;
  url: string;
}

export type NewCustomizePaymentType = {
  paymentStatus: "Pending" | "Completed" | "Failed" | string;
  bookingId: string;
  mail: string;
  receivedFrom: "crm" | "accounts" | string;
  isScheduledPayment: boolean;
  contact: number | string;
  paymentAddedOn: string; // ISO date
  project: string;
  accountsModifiedOn?: string; // ISO date
  paymentAddedBy: string;
  paymentamount: number;
  crmExecutiveName?: string;
  customizationDocId?: string;
  currentAssignee?: string;
  paidBy: string;
  paymentCount: number;
  paymentDetails: NewSinglePaymentDetailsType[];
  unitNo: string;
  tallyNo?: string;
  token: string;
  accountsApprovedBy?: string;
  accountsApprovedOn?: string;
  // Additional custom fields
  balancePayable?: number;
  totalCost?: number;
};

export type NewSinglePaymentDetailsType = {
  amount: number;
  paymentType:
    | ""
    | "cash"
    | "card"
    | "cheque"
    | "upi"
    | "online transfer"
    | "rtgs"
    | "tds"
    | "dd";
  date: string;

  // Common fields
  bankName: string;
  invoiceNo?: string;
  cardNo?: string;
  nameOnCard?: string;
  typeOfCard?:
    | ""
    | "Debit Card"
    | "VISA"
    | "American Express"
    | "Credit Card"
    | "Rupay"
    | "Master Card";

  // Cheque fields
  chequeNo?: number | string;
  chequeDate?: string;
  chequeGivenName?: string;

  // UPI / Online / RTGS / TDS fields
  transactionReferenceNo?: string;

  // DD fields
  branchName?: string;
  ddNo?: string;
  ddDate?: string;
  ddGivenName?: string;

  // Additional custom fields
  referNo?: string;
  balancePayable?: number;
  fileDetails?: any[];
};

export type NewTableRowType = {
  arrayIdx: number;
  commonDetails: NewCustomizePaymentType;
  paymentDetails: NewSinglePaymentDetailsType;
};
