import type { FileDetailsType } from "@/pages/customization/utils/types";
import type { ReactNode } from "react";

export type customerUserType = {
  bookingToken: string;
  email: string;
  software: string[];
  status: string;
  unitNumber: string;
  flatNumber: string;
  project: string;
  username: string;
  isFirstLogin: boolean | null;
};

export type CrmNotificationType = {
  icon: string;
  body: string;
  project: string;
  to_sub_software: string;
  redirectUrl: string;
  from_sub_software: string;
  to_software: string;
  send_by: string;
  bookingToken: string;
  from_software: string;
  tags: string[];
  title: string;
  createdAt: string;
  subTabName: string;
  id: string;
  paymentToken: string;
  parkingType: "bike" | "car";
};

export type DetailsActionsTab = {
  name: string;
  route: string;
  icon: ReactNode;
  isActive: boolean;
};

export type TimeStamp = {
  seconds: number;
  nanoseconds: number;
};

interface BaseNode {
  status?: string;
  agreementType?: string;
}

export interface FileNode extends BaseNode {
  isFolders: false;
  files: string[];
}

export interface FolderNode extends BaseNode {
  isFolders: true;
  folders: Record<string, FolderOrFileNode>;
}

type FolderOrFileNode = FileNode | FolderNode;

export type StorageDataType = Record<string, FolderOrFileNode>;

export type FileNodeTree = {
  type: "file";
  name?: string;
  size?: number;
  createdAt?: string;
  modifiedAt?: string;
  fileName?: string;
  fileType?: string;
  url?: string;
  uploadedAt: TimeStamp;
  uploadedBy?: string;
  generatedBy?: string;
  signStatus?: string;
  generatedOn?: TimeStamp;
  modifiedDate?: TimeStamp;
  token?: string;
};

export type FolderNodeTree = {
  type: "folder";
  name?: string;
  dir: {
    [key: string]: TreeNode;
  };
  createdAt?: string;
  modifiedAt?: string;
  endpoint?: string;
  token?: string;
};

export type TreeNode = FileNodeTree | FolderNodeTree;

export type RootTree = FolderNodeTree;

export type StorageTreeType = {
  Root: RootTree;
};

export type ErrorToastType = {
  response?: {
    data?: {
      message?: string;
    };
    status?: number;
  };
  message?: string;
  name?: string;
  stack?: string;
};

export interface CostBreakupDetails {
  [key: string]: string;
}

export interface ProjectCostDataMap {
  basic?: CostBreakupDetails;
  internal?: CostBreakupDetails;
  [key: string]: CostBreakupDetails | undefined;
}

export interface CostSheetConstructDataType {
  __UnitProject?: string;
  __UnitNumber?: string;
  __UnitType?: string;
  __UnitCore?: string;
  __UnitWing?: string;
  __UnitFloorNumber?: string;
  __UnitFlatNumber?: string;
  __UnitBookedOn?: TimeStamp;
  __IsCarParkingChanged?: boolean;
  __IsBikeParkingChanged?: boolean;
  __UnitCarpetArea?: number;
  __UnitBalconyArea?: number;
  __UnitCommonArea?: number;
  __UnitPrivateTerrace?: number;
  __UnitBuiltupArea?: number;
  __UnitUds?: number;
  __GstApplied?: number;

  __UnitOriginalPrice?: number;
  __UnitDiscountedPrice?: number;
  __UnitAllInclusiveCost?: number;
  __UnitFloorRaiseCost?: number;
  __UnitRawFlatValue?: number;
  __UnitAgreementValue?: number;
  __UnitAllotmentCost?: number;
  __UnitPlcCost?: number;
  __UnitBikeParkingCost?: number;
  __UnitKitchenSlabCost?: number;
  __UnitGSTCost?: number;
  __UnitCorpusCost?: number;
  __UnitMaintenanceCost?: number;
  __UnitRegistration?: number;
  __UnitBookingStatus?: string;
  __UnitTotalCost?: number;

  __UnitInternalDiscount?: number;
  __UnitIBasicCost?: number;
  __UnitInfrastructureCost?: number;
  __UnitLegalCost?: number;
  __UnitClubHouseCost?: number;
  __UnitTNEBCost?: number;
  __UnitSTPCost?: number;
  __UnitMaterialCost?: number;
  __UnitBasicPrice?: number;
  __UnitOtherCharges?: number;
  __UnitMaterialGst?: number;
  __UnitAmenitiesCost?: number;
  __UnitAdminCost?: number;
}
export interface bankerDetails {
  name: string;
  bankName: string;
  addedBy: string;
  addedOn: TimeStamp;
  remarks: string;
}

export type BookingsTabData = {
  sales_assiged_type: string;
  bookingFormEditedOn: TimeStamp;
  is_sales_collected: boolean;
  costSheetDocRef: string;
  lastSaleAndConstructionAgreementGeneratedOn: TimeStamp;
  received_amount: number;
  isTenPercentCompleted: boolean;
  sqftPrice_ManagerDisc: number;
  lastUpdatedDemandLetterGeneratedOn: TimeStamp;
  project: string;
  lastAllotmentLetterGeneratedOn: TimeStamp;
  clientTitle: string;
  isUpdatedDemandLetterGenerated: boolean;
  constructionStageDocRef: string;
  valid_email: string;
  clientName: string;
  bhktype: number;
  reference_token: string;
  assignedOn: TimeStamp;
  credit_note_value: number;
  crmModifiedAt: TimeStamp;
  demandRaisedCount: number;
  countryName: string[];
  preSalesExecutive: string;
  is_active: boolean;
  is_reference: boolean;
  bookedUnitNumber: string;
  cost_sheet_generated: boolean;
  follow_up: TimeStamp;
  source_received_on: TimeStamp;
  isAllotmentLetterGenerated: boolean;
  signingDate: TimeStamp;
  valid_phone_number: string;
  _IS_DATA_STORED: boolean;
  paymenttype: string;
  demandDate: TimeStamp;
  selectedScheme: string;
  assignedBy: string;
  isWelcomeLetterGenerated: boolean;
  totalBalancePayable: number;
  ten_percentage_cost: number;
  assignedRemarks: string;
  status: string;
  sqftPrice_Discounted: number;
  isCurrentDemandAmountFullyPaid: boolean;
  campaignName: null | string;
  floor_number: number;
  bookedYear: number;
  core_number: string;
  card_type: string;
  crmExecutiveName: string;
  sqftPrice_ExecutiveDisc: number;
  unitDocRef: string;
  flat_number: string;
  bookedOn: TimeStamp;
  isPaymentStart: boolean;
  sqftPrice_Original: number;
  manager_booking_approval_status: string;
  editUnitDetails: boolean;
  bankername: string;
  other_discount_type: string;
  isSaleAndConstructionAgreementGenerated: boolean;
  sitevisit_schedule_type: string;
  isBookingFormGenerated: boolean;
  formId: null | string;
  currentDemandDocRef: string;
  phoneNumber: string[];
  bookedSubSource: string;
  bookedMainSource: string;
  postsalesModifiedOn: TimeStamp;
  discounted_total_amount: number;
  bookingFormDocRef: string;
  total_cost: number;
  lastWelcomeLetterGeneratedOn: TimeStamp;
  tenPercentageBalancePayable: number;
  postSaleRef: string;
  isdCode: string[];
  square_feet: number;
  leadToken: string;
  currentDemandPercentage: number;
  postSalesExecutive: string;
  reference_type: string;
  emailId: string[];
  token: string;
  sNo: number;
  bookedFlatDetails: {};
  manager_cancellation_approval_status: string;
  manager_flatSwap_approval: string;
  isReferenceApplicable: boolean;
  isCreditScoreApplicable: boolean;
  bankerDetails: bankerDetails[];
  currentAssignee: string;
  scheduledPayment: string;
  loanDetailsUpdatedBy: boolean | undefined;

  // agreements generated or not
  isWelcomeCallGenerated: boolean | undefined;
  isSaleDeedAgreementGenerated: boolean | undefined;
  isPermissionToMortgageGenerated: boolean | undefined;
  isNocGenerated: boolean | undefined;
  isModAgreementGenerated: boolean | undefined;
  isTpaAgreementGenerated: boolean | undefined;
  isGiveAwayLetterGenerated: boolean;
  isDeedOfGuaranteeGenerated: boolean;
  isDeedOfUndertakingGenerated: boolean;

  //   Handing over documents
  isBikeParkingLetterGenerated: boolean | undefined;
  isCarParkingAgreementGenerated: boolean | undefined;
  isStampDutyLetterGenerated: boolean | undefined;
  isBillOfConstructionPossessionLetterGenerated: boolean | undefined;
  isDeclarationLetterGenerated: boolean | undefined;
  isGiftHandingOverLetterGenerated: boolean | undefined;
  isMaintenanceLetterGenerated: boolean | undefined;
  isKeyHandingOverLetterGenerated: boolean | undefined;
  isSatisfactionLetterGenerated: boolean | undefined;
  isMaintenanceServiceAgreementGenerated: boolean | undefined;

  agreementSigningDate: TimeStamp;

  // agreements uploaded or not
  isSignedWelcomeCallUploaded: boolean;
  isSignedAllotmentLetterUploaded: boolean;
  isSignedWelcomeLetterUploaded: boolean;
  isSignedSaleAndConstructionAgreementUploaded: boolean;
  isSignedSaleDeedAgreementUploaded: boolean;
  isSignedPermissionToMortgageUploaded: boolean;
  isSignedNocUploaded: boolean;
  isSignedUpdatedDemandLetterUploaded: boolean;
  isSignedTpaAgreementUploaded: boolean;
  isSignedModAgreementUploaded: boolean;

  // Signed Handing over documents
  isSignedBikeParkingLetterUploaded: boolean;
  isSignedCarParkingAgreementUploaded: boolean;
  isSignedStampDutyLetterUploaded: boolean;
  isSignedBillOfConstructionPossessionLetterUploaded: boolean;
  isSignedDeclarationLetterUploaded: boolean;
  isSignedGiftHandingOverLetterUploaded: boolean;
  isSignedMaintenanceLetterUploaded: boolean;
  isSignedKeyHandingOverLetterUploaded: boolean;
  isSignedSatisfactionLetterUploaded: boolean;
  isSignedMaintenanceServiceAgreementUploaded: boolean;

  registrationDate: TimeStamp;
  saleDeedNumber: string | number;
  loanBankName: string;
  loanAmountSanctioned: string | number;
  loanDateSanctioned: TimeStamp;
  DDamount: string | number;
  DDno: string | number;
  DDdate: TimeStamp;
  DDaddKeyNote: boolean;
  manager_parking_approval: string;
  isBikeParkingSwapAllowed: boolean;
  parking_type: string;
  isCarParkingSwapAllowed: boolean;

  // agreement generated timestamps
  lastWelcomeCallGeneratedOn: TimeStamp;
  lastPermissionToMortgageGeneratedOn: TimeStamp;
  lastNocGeneratedOn: TimeStamp;
  lastModAgreementGeneratedOn: TimeStamp;
  lastTpaAgreementGeneratedOn: TimeStamp;
  lastSaleDeedAgreementGeneratedOn: TimeStamp;
  lastDeedOfGuaranteeAgreementGeneratedOn: TimeStamp;
  lastDeedOfUndertakingAgreementGeneratedOn: TimeStamp;

  // Handing over documents Generated on
  lastBikeParkingLetterGeneratedOn: TimeStamp;
  lastCarParkingAgreementGeneratedOn: TimeStamp;
  lastStampDutyLetterGeneratedOn: TimeStamp;
  lastBillOfConstructionPossessionLetterGeneratedOn: TimeStamp;
  lastDeclarationLetterGeneratedOn: TimeStamp;
  lastGiftHandingOverLetterGeneratedOn: TimeStamp;
  lastMaintenanceLetterGeneratedOn: TimeStamp;
  lastKeyHandingOverLetterGeneratedOn: TimeStamp;
  lastSatisfactionLetterGeneratedOn: TimeStamp;
  lastMaintenanceServiceAgreementGeneratedOn: TimeStamp;

  DOCUMENTSUPLOADED: boolean;

  flatSwapRequestFrom: string;
  parkingSwapRequestFrom: string;

  // for build error , may not be required
  isCustomizationFeasibilityChecked?: boolean;

  isCustomerRequestedFlatSwap: boolean | undefined;
  isCustomerRequestedFlatCancel: boolean | undefined;

  // Revisit Keys
  visitLimit?: number;
  visitRemaining?: number;
  visitRequested?: false;
  visitUsed?: number;
};

export type ApplicantDataType = {
  __ApplicantMobileNumber: number;
  __BookedSubSource: string;
  __ApplicantFunction: string;
  __ApplicantCompanyName: string;
  __CoApplicantsCount: number;
  __ModeOfPayment: string;
  __ApplicantAddress: string;
  __ApplicantProfession: string;
  __ApplicantAnnualIncome: string;
  __SquareFeet_booked: number;
  __BookedMainSource: string;
  __ApplicantIndustry: string;
  __ApplicantPermanentAddress: string;
  __ApplicantsGuardianOptions: string;
  __Booked_Flat_Type: number;
  __PurposeOfPurchasing: string;
  __ApplicantMaritalStatus: string;
  __ApplicantPOAHolder: string;
  __TotalCost: number;
  __ApplicantDesignation: string;
  __ProjectName: string;
  __ApplicantDOB: TimeStamp;
  __ApplicantGuardianName: string;
  __ApplicantResidential: string;
  __ApplicantName: string;
  __IsApplicantExistingCustomer: string;
  __ApplicantAadharCardNumber: number;
  __ApplicantPincode: number;
  __UnitNumber: number;
  __DiscountedRate: number;
  __ApplicantEmailId: string;
  __ApplicantTitle: string;
  __ApplicantAnniversaryDate: TimeStamp;
  __ExistingCustomerProject_And_apartmentNo: string;
  __ApplicantOrganisationType: string;
  __AdvancedAmount: number;
  __ApplicantNationality: string;
  __ApplicantOfficeLocation: string;
  __BookedDate: TimeStamp;
  __ApplicantPermanentPincode: number;
  __ApplicantPanCardNumber: string;
  __UpdatedOn: TimeStamp;
  token: string;
};

export type CoApplicantDataType = {
  __CoApplicantsGuardianOptions: string;
  __CoApplicantDOB: TimeStamp;
  __CoApplicantName: string;
  __CoApplicantMaritalStatus: string;
  __CoApplicantMobileNumber: number;
  __CoApplicantPincode: number;
  __CoApplicantEmailId: string;
  __CoApplicantGuardianName: string;
  __CoApplicantPermanentAddress: string;
  __CrmEditedOn: TimeStamp;
  __CoApplicantTitle: string;
  __CoApplicantPanCardNumber: string;
  __CoApplicantNationality: string;
  __CoApplicantDesignation: string;
  __CoApplicantResidential: string;
  __CoApplicantCompanyName: string;
  __CoApplicantProfession: string;
  __CrmEditedBy: string;
  __CoApplicantAadharCardNumber: number | string;
  __CoApplicantAddress: string;
  __Index: number;
  token: string;
};

export type CostSheetType = {
  __UnitOriginalPrice: number;
  __UnitPrivateTerrace: number;
  __Unitdeedflatconstruction: number;
  __GstApplied: number;
  __UnitPayable: number;
  __UnitType: number;
  __UnitLegalCost: number;
  __UnitUds: number;
  __UnitCore: number;
  __UnitBookingStatus: string;
  __UnitFlatFortyPercentageCost: number;
  __UnitMaterialCost: number;
  __UnitBalconyArea: number;
  __UnitWing: string;
  __UnitAgreementValue: number;
  __UnitCompositeFlatConstruction: number;
  __UnitGSTCost: number;
  __UnitTNEBCost: number;
  __UnitMaintenanceCost: number;
  __UnitProject: string;
  __UnitTotalCost: number;
  __UnitCorpusCost: number;
  __UnitRawFlatValue: number;
  __UnitIBasicCost: number;
  __UnitPlcCost: number;
  __UnitCarpetArea: number;
  __UnitFlatFivePercentageCost: number;
  __UnitClientName: string;
  __UnitBikeParkingCost: number;
  __UnitAllInclusiveCost: number;
  __UnitClubHouseCost: number;
  __UnitFlatTenPercentageCost: number;
  __UnitRegistration: number;
  __UnitDiscountedPrice: number;
  __UnitBookedOn: TimeStamp;
  __UnitInternalDiscount: number;
  __UnitSTPCost: number;
  __UnitBuiltupArea: number;
  __UnitNumber: number;
  __UnitFloorNumber: number;
  __UnitFloorRaiseCost: number;
  __UnitFlatNumber: string;
  __UnitAllotmentCost: number;
  __CrmExecutiveName: string;
  __UnitOtherCharges: number;
  __UnitKitchenSlabCost: number;
  __UnitCommonArea: number;
  __UnitInfrastructureCost: number;
  __IsCarParkingChanged: boolean;
  __IsBikeParkingChanged: boolean;
  token: string;
};

export type PaymentScheduleDataType = {
  bookingData: BookingsTabData;
  amountPaid: string;
  paidPercentage: number;
  costSheetData: CostSheetType;
  table: {
    context: string;
    percentage: string;
    value: string;
    status: string;
  }[];
  totalFlatValue: string;
  material_gst: string;
  totalAgreementValue: string;
  totalFlatCost: string;
  costTable: {
    id: number;
    name: string;
    price: number;
  }[];
};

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
  chequeGivenName: TimeStamp;
  chequeNo: string;
  ddNo: string;
  branchName: string;
  ddGivenName: string;
  ddDate: TimeStamp;
};

export type PaymentTransectionType = {
  contact: number;
  paymentStatus: string;
  paymentamount: number;
  paymentAddedOn: TimeStamp;
  currentAssignee: string;
  tenPercentage_balance: number;
  accountsModifiedOn: TimeStamp;
  bookingid: string;
  postSalesExec: string;
  tenPecentage_cost: number;
  mail: string;
  receivedFrom: string;
  isScheduledPayment: boolean;
  paymentDetails: PaymentDetailsType[];
  paymentReceiptFiles: FileDetailsType[];
  totalCost: number;
  project: string;
  paymentCount: number;
  tenpercentage_status: boolean;
  paidBy: string;
  paymentAddedBy: string;
  balancePayable: number;
  unitNo: number;
  token: string;
  createdAt: TimeStamp;
  paidOn: TimeStamp;
  tallyNo: string;
  accountsApprovedBy: string;
  accountsApprovedOn: TimeStamp;
};

export type TransectionTableDataType = {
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
  // FileDetails
  paymentReceiptFiles: FileDetailsType[];
  type: string;
  bankName: string;
  referNo: string;
  cardNo: string;
  chequeNo: string;
  ddNo: string;
  invoiceNo: string;
  tallyNo: string;
  nameOnCard: PaymentDetailsType["nameOnCard"];
  typeOfCard: PaymentDetailsType["typeOfCard"];
  chequeDate: PaymentDetailsType["chequeDate"];
  chequeGivenName: PaymentDetailsType["chequeGivenName"];
};

export type DemandHistoryDataType = {
  isCurrent: boolean;
  fileName: string;
  executiveName: string;
  updatedBalanceAmount: number;
  balanceAmount: number;
  floorNo: number;
  raisedBy: string;
  demandRaisedDepartment: string;
  modifiedAt: TimeStamp;
  status: string;
  orderNo: number;
  demandRaisedPercentage: number;
  dueDate: TimeStamp;
  bookedOn: TimeStamp;
  customerName: string;
  fileCreatedAt: TimeStamp;
  updatedPaidAmount: number;
  type: string;
  fileSize: number;
  receivableAsPerStage: number;
  unitNo: number;
  amountPaidTillDate: number;
  project: string;
  bookingDocId: string;
  isFullyPaid: boolean;
  fileUrl: string;
  flatNo: number;
  totalFlatCost: number;
  demandRaisedAmount: number;
  raisedOn: TimeStamp;
  demandRaisedDate: TimeStamp;
  subOrderNo: number;
  fileType: string;
  core: number;
  token: string;
};

export type DemandDetailsType = {
  __Core: number;
  __UnitNumber: number;
  __UpdatedOn: TimeStamp;
  __ConstructionStage: number;
  __FloorNumber: number;
  __UpdatedBy: string;
  __Type: number;
  __Project: string;
  token: string;
};

export type DemandTabDataType = {
  details: DemandDetailsType;
  historyData: DemandHistoryDataType[];
};

export type InterestDetailsDataType = {
  context: string;
  date: TimeStamp;
  interestAmount: number;
  overdueDays: number;
  paidAmount: number;
};

export type OverAllInterestDetailsDataType = {
  closingBalance: number;
  closingInterest: number;
  demandAmount: number;
  demandDate: TimeStamp;
  demandNo: number;
  demandToken: string;
  nextDemandDate: TimeStamp;
  interestDetails: InterestDetailsDataType[];
};

export type InterestDataType = {
  bookedOn: TimeStamp;
  bookingDocId: string;
  clientName: string;
  fileCreatedAt: TimeStamp;
  fileName: string;
  fileSize: number;
  fileType: string;
  fileUrl: string;
  lastClosingBalance: number;
  modifiedAt: TimeStamp;
  orderNo: number;
  project: string;
  raisedBy: string;
  raisedOn: TimeStamp;
  totalFlatCost: number;
  totalInterestAmount: number;
  overAllInterestDetails: OverAllInterestDetailsDataType[];
  unitNo: string;
  token?: string;
  active?: boolean;
  interestData: {
    closingBalance: string | number;
    closingInterest: string | number;
    totalInterest: string | number;
    interestRaisedBy: string;
    interestRaisedOn: TimeStamp;
    paymentDetails: {
      paymentDate: TimeStamp;
      paymentName: string;
      amount: string | number;
      interestAmount: number | string;
      interestCalculatedDaysCount: string | number;
    }[];
  }[];
};
