import type { IconType } from "react-icons/lib";

export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,64}$/;

export type ActiveProjectType = {
  name: string;
  logoUrl: string;
  location: string;
};

export type RevisitStatus =
  | "pending"
  | "requested"
  | "rescheduled"
  | "scheduled"
  | "cancelled"
  | "rejected"
  | "completed";

export interface RevisitDataType {
  bookingId?: string;
  clientName?: string;
  createdAt?: string;
  createdBy?: string;
  id?: string;
  token?: string;
  visitNo: number | string;
  unitNo?: string;
  status: RevisitStatus;

  createdBySoftware: "CRM" | "CUSTOMER" | boolean;

  requestedData: {
    visitDate?:string;
    visitTime?:string;
    date: string;
    time: string;
    remarks: string;
  };

  reScheduled?: {
    reScheduledVisitDate: string;
    reScheduledVisitTime: string;
    rescheduledRemarks: string;
    rescheduledBy: string;
    rescheduledAt?: string;
  } | null;

  rejectedData?: {
    remarks: string;
    rejectedBy: string;
    rejectedAt?: string;
  } | null;

  cancelledData?: {
    cancelledAt?: string;
    remarks: string;
    cancelledBy: string;
  } | null;

  completedData?: {
    completedAt: string;
    completedBy: string;
    remarks: string;
  } | null;
}

export interface CustomerAppTabsType {
  name: string;
  route: string;
  icon: IconType;
  isActive: boolean;
}

export interface APICommon {
  timestamp: string;
  path: string;
}

export interface SuccessResponseType<T> extends APICommon {
  success: true;
  statusCode: 200 | 201;
  data: T;
}

export interface ErrorResponseType extends APICommon {
  success: false;
  statusCode: 400 | 401 | 404;
  message: {
    message: string;
    error: string;
    statusCode: 400 | 401 | 404;
  };
}

export type APIResponse<T> = SuccessResponseType<T> | ErrorResponseType;

// ============================================
// CUSTOMER PORTAL AUTH TYPES
// ============================================

// Portal branding
export interface CustomerPortalInfoResponse {
  portal: string;
  organizationName: string;
  brandName: string;
  logoUrl: string | null;
  loginMethods: ("PASSWORD" | "OTP")[];
}

// Login request
export interface CustomerLoginRequest {
  portal: string;
  identifier: string;
  password: string;
}

// Customer organization
export interface CustomerOrganization {
  id: string;
  organizationName: string;
  brandName: string;
  logoUrl: string | null;
}

// Customer profile
export interface CustomerProfile {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  lastLoginAt: string | null;
  organization: CustomerOrganization;
  mustChangePassword: boolean;
  unitsCount: number;
}

// Login response
export interface CustomerLoginResponse {
  accessToken: string;
  mustChangePassword: boolean;
  customer: CustomerProfile;
}

// OTP purpose
export type CustomerOtpPurpose = "LOGIN" | "RESET_PASSWORD";

// OTP channel
export type CustomerOtpChannel = "EMAIL" | "PHONE";

// Request OTP
export interface CustomerRequestOtpRequest {
  portal: string;
  identifier: string;
  purpose?: CustomerOtpPurpose;
}

// Request OTP response
export interface CustomerRequestOtpResponse {
  message: string;
  expiresInSeconds: number;
  resendAfterSeconds: number;
  sentTo: string | null;
  channel?: CustomerOtpChannel;
}

// Verify OTP request
export interface CustomerVerifyOtpRequest {
  portal: string;
  identifier: string;
  otp: string;
}

// Verify OTP response
export type CustomerVerifyOtpResponse = CustomerLoginResponse;

// Reset password request
export interface CustomerResetPasswordRequest extends CustomerVerifyOtpRequest {
  newPassword: string;
}

// Change password request
export interface CustomerChangePasswordRequest {
  currentPassword?: string;
  newPassword: string;
}

// Common message response
export interface CustomerAuthMessageResponse {
  message: string;
}

// Refresh token response
export interface CustomerRefreshResponse {
  accessToken: string;
}

// Logout response
export type CustomerLogoutResponse = CustomerAuthMessageResponse;

// Logout all response
export type CustomerLogoutAllResponse = CustomerAuthMessageResponse;

// Change password response
export type CustomerChangePasswordResponse = CustomerAuthMessageResponse;

// Reset password response
export type CustomerResetPasswordResponse = CustomerAuthMessageResponse;

// Current customer response
export type CustomerMeResponse = CustomerProfile;

/* =========================================
   CUSTOMER PORTAL — COMMON TYPES
========================================= */

export interface CustomerPortalFile {
  fileName: string;
  fileType: string;
  url: string | null;
}

export interface CustomerPortalFileWithSize extends CustomerPortalFile {
  size: number | null;
}

export interface CustomerPortalProject {
  id: string;
  name: string;
  location: string | null;
  logoUrl: string | null;
}

export interface CustomerPortalUnit {
  id: string;
  unitNumber: string;
  blockTower: string | null;
  floorNumber: number | null;
  bhkType: string | null;
  superBuiltUpArea: number | null;
  constructionStage: number | null;
}

export interface CustomerPortalPaymentSummary {
  totalCost: number | null;
  paidAmount: number;
  balanceAmount: number | null;
  paidPercent: number | null;
}

/* =========================================
   MY BOOKINGS / UNITS
========================================= */

export interface CustomerBookingListItem {
  bookingId: string;
  label: string;
  status: string;
  isCancelled: boolean;
  bookedDate: string;
  project: CustomerPortalProject;
  unit: CustomerPortalUnit;
  totalCost: number | null;
  paidAmount: number;
  balanceAmount: number | null;
  paidPercent: number | null;
  isCustomizationFeasibilityChecked?: boolean;
  selectedScheme?: boolean;
}

export type CustomerBookingsResponse = CustomerBookingListItem[];

/* =========================================
   BOOKING DASHBOARD
========================================= */

export interface CustomerBookingDashboardResponse {
  bookingId: string;
  status: string;
  header: {
    unitNumber: string;
    projectName: string;
    projectLogoUrl: string | null;
    builderName: string;
    builderLogoUrl: string | null;
    unreadNotifications: number;
  };
  tiles: {
    paidPercent: number | null;
    amountDue: number;
    constructionStage: number | null;
    agreementsSigned: number;
    agreementsTotal: number;
    openTickets: number;
    unreadChat: number;
    hasFloorPlan: boolean;
  };
}

/* =========================================
   UNIT DETAILS
========================================= */

export interface CustomerBookingReference {
  type: "EMPLOYEE" | "CUSTOMER";
  name: string | null;
  unitNumber?: string | null;
}

export interface CustomerBookingContact {
  name: string;
  phone: string | null;
  email: string | null;
  role: "CRM Executive" | "Sales Executive";
}

export interface CustomerBookingDetailResponse {
  bookingId: string;
  status: string;
  customerName: string;
  email: string | null;
  phone: string | null;
  verifiedEmail: string | null;
  verifiedPhone: string | null;
  project: CustomerPortalProject;
  unit: {
    id: string;
    unitNumber: string;
    blockTower: string | null;
    wing: string | null;
    floorNumber: number | null;
    bhkType: string | null;
    carpetArea: number | null;
    balconyArea: number | null;
    commonArea: number | null;
    superBuiltUpArea: number | null;
    uds: number | null;
    constructionStage: number | null;
    carParkCount: number;
    bikeParkCount: number;
  };
  unitNumber: string;
  flatType: string | null;
  sqft: number | null;
  bookedDate: string;
  originalSqftPrice: number | null;
  discountedSqftPrice: number | null;
  totalDiscount: number | null;
  reference: CustomerBookingReference | null;
  leadSource: string | null;
  leadSubSource: string | null;
  paymentMode: string;
  paymentModeLabel: string | null;
  paymentScheme: string | null;
  payment: CustomerPortalPaymentSummary & {
    paidPercent: number | null;
  };
  contact: CustomerBookingContact | null;
  actions: {
    canRequestSwap: boolean;
    canRequestCancel: boolean;
  };
}

/* =========================================
   BOOKING FORM — READ ONLY
========================================= */

export interface CustomerBookingFormApplicant {
  role: string;
  sortOrder: number;
  data: unknown;
}

export interface CustomerBookingFormResponse {
  submitted: boolean;
  status: string | null;
  submittedAt: string | null;
  submissionSource?: string | null;
  schema: unknown | null;
  applicants: CustomerBookingFormApplicant[];
}

/* =========================================
   COST SHEET
========================================= */

export interface CustomerCostSheetRow {
  key: string;
  particulars: string;
  amount: number | null;
  isTaxComponent: boolean;
  includeInTotal: boolean;
}

export interface CustomerCostSheetSection {
  title: string;
  rows: CustomerCostSheetRow[];
  sectionTotal: number;
}

export interface CustomerCostSheetResponse {
  available: boolean;
  message?: string;
  flatDetails?: {
    projectName: string;
    unitNumber: string;
    block: string | null;
    floor: number | null;
    flatType: string | null;
    carParking: number;
  };
  areaDetails?: {
    carpetArea: number | null;
    balconyArea: number | null;
    commonArea: number | null;
    superBuiltUpArea: number | null;
    uds: number | null;
  };
  pricing?: {
    originalSqftPrice: number | null;
    discountedSqftPrice: number | null;
    totalDiscount: number | null;
  };
  sections?: CustomerCostSheetSection[];
  totalCost?: number | null;
  bookingStatus?: string;
  costSheetStatus?: string;
  generatedOn?: string;
  pdf?: CustomerPortalFile[];
}

/* =========================================
   PAYMENT SCHEDULE
========================================= */

export interface CustomerPaymentScheduleStage {
  id: string;
  stage: string;
  percent: number;
  amount: number;
  paidAmount: number;
  balanceAmount: number;
  status: "Completed" | "Pending";
}

export interface CustomerPaymentScheduleResponse {
  projectName: string;
  unitNumber: string;
  paymentScheme: string | null;
  paidPercent: number;
  summary: {
    uds: number | null;
    scheme: string | null;
    totalFlatValue: number;
    gst: number;
    totalFlatCost: number;
    totalPaid: number;
    balance: number;
  };
  stages: CustomerPaymentScheduleStage[];
  total: {
    percent: number;
    amount: number;
  };
  demandedPercent: number;
  lastDemandedDate: string | null;
}

/* =========================================
   PAYMENTS HISTORY
========================================= */

export interface CustomerPaymentReceipt {
  submissionId: string;
  receiptNo: string | null;
  files: CustomerPortalFile[];
}

export interface CustomerPaymentTransaction {
  id: string;
  date: string;
  type: string;
  typeLabel: string | null;
  paidAmount: number | null;
  balancePayable: number | null;
  status: "RECEIVED" | "UNDER_VERIFICATION";
  bankName: string | null;
  cardOrChequeNo: string | null;
  chequeGivenName: string | null;
  files: CustomerPortalFile[];
  receipt: CustomerPaymentReceipt | null;
}

export interface CustomerPaymentsResponse {
  totals: {
    totalFlatCost: number;
    totalPaid: number;
    balancePayable: number;
    underVerification: number;
    paidPercent: number | null;
  };
  transactions: CustomerPaymentTransaction[];
}

/* =========================================
   DEMAND LETTER — DEMANDS
========================================= */

export interface CustomerDemandItem {
  id: string;
  demandNo: string;
  demandPercent: number | null;
  stagePercent: number | null;
  demandDate: string;
  dueDate: string;
  amount: number | null;
  paid: number | null;
  balance: number | null;
  status: string;
  interestTillDate: number | null;
  constructionStageWhenRaised: number | null;
  files: CustomerPortalFile[];
}

export interface CustomerDemandsResponse {
  currentConstructionStage: number | null;
  totalDue: number;
  demands: CustomerDemandItem[];
}

/* =========================================
   DEMAND LETTER — INTEREST
========================================= */

export interface CustomerInterestStatement {
  id: string;
  bookedOn: string;
  particulars: string;
  statementNo: string;
  asOfDate: string;
  totalFlatCost: number | null;
  lastClosingBalance: number;
  interestAmount: number | null;
  interestWaived: number | null;
  gstAmount: number | null;
  totalInterest: number | null;
  raisedBy: string | null;
  raisedOn: string;
  files: CustomerPortalFile[];
}

export interface CustomerInterestResponse {
  bookedOn: string;
  statements: CustomerInterestStatement[];
}

/* =========================================
   AGREEMENTS
========================================= */

export interface CustomerAgreementItem {
  id: string;
  name: string;
  type: string;
  status: string;
  signedDate: string | null;
  completedAt: string | null;
  document: CustomerPortalFile[];
  signedCopy: CustomerPortalFile[];
}

export interface CustomerAgreementsResponse {
  completed: number;
  total: number;
  percent: number;
  items: CustomerAgreementItem[];
}

/* =========================================
   DOCUMENTS
========================================= */

export interface CustomerDocumentItem {
  id: string;
  label: string;
  date: string | null;
  fileName: string;
  fileType: string;
  size: number | null;
  url: string | null;
}

export interface CustomerDocumentFolder {
  key: string;
  name: string;
  files: CustomerDocumentItem[];
}

export type CustomerDocumentsResponse = CustomerDocumentFolder[];

/* =========================================
   FLOOR PLAN
========================================= */

export interface CustomerFloorPlanResponse {
  unitNumber: string;
  flatType: string | null;
  url: string | null;
}

/* =========================================
   NOTIFICATIONS
========================================= */

export interface CustomerNotificationsQuery {
  page?: number;
  pageSize?: number;
}

/*
 * Exact notification list and unread-count shapes need to be
 * confirmed from CustomerNotificationsService.
 */
export type CustomerNotificationsResponse = unknown;
export type CustomerUnreadCountResponse = unknown;

export interface GetNotificationsParams {
  page?: number;
  pageSize?: number;
}

export interface NotificationType {
  id: string;
  organizationId: string | null;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  paymentDocId?: string | null;
}

export interface GetNotificationsReturnType {
  data: NotificationType[];
  total: number;
  unread: number;
  page: number;
  pageSize: number;
}

export interface UnreadNotificationCountReturnType {
  unread: number;
}

export interface MarkNotificationReadReturnType {
  id: string;
  unread: number;
}

export interface MarkAllNotificationsReadReturnType {
  updated: number;
  unread: number;
}

/* =========================================
   GENERIC MESSAGE RESPONSES
========================================= */

export interface CustomerPortalMessageResponse {
  message: string;
}

// ============================================
// Customer Portal - Manage Flat
// ============================================

export type CustomerRequestType = "FLAT_SWAP" | "FLAT_CANCEL" | "FLAT_REVISIT";

export type CustomerRequestStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "ACCEPTED"
  | "REJECTED"
  | "CLOSED";

export interface CreateCustomerServiceRequestRequest {
  type: CustomerRequestType;
  reason: string;
  preferredUnitId?: string;
  preferredDate?: string;
}

export interface CustomerServiceRequest {
  id: string;
  bookingId: string;
  type: CustomerRequestType;
  typeLabel: string;
  status: CustomerRequestStatus;
  reason: string;
  preferredUnitId: string | null;
  preferredDate: string | null;
  staffRemarks: string | null;
  handledByName: string | null;
  handledAt: string | null;
  createdAt: string;
}

export interface CreateCustomerServiceRequestResponse {
  message: string;
  request: CustomerServiceRequest;
}

export type CustomerServiceRequestsResponse = CustomerServiceRequest[];

export interface WithdrawCustomerServiceRequestResponse {
  message: string;
}

// ============================================
// Customer Portal - Tickets
// ============================================

export type CustomerTicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CLOSED";

export interface CreateCustomerTicketRequest {
  subject: string;
  description: string;
  files?: File[];
}

export interface CreateCustomerTicketResponse {
  message: string;
  ticket: {
    id: string;
    ticketNo: string;
    subject: string;
    status: CustomerTicketStatus;
    createdAt: string;
    unitNumber: string;
  };
}

export interface CustomerTicketListItem {
  id: string;
  ticketNo: string;
  subject: string;
  status: CustomerTicketStatus;
  createdAt: string;
  updatedAt: string;
  bookingId: string;
  unitNumber: string;
  replies: number;
}

export interface CustomerTicketListResponse {
  data: CustomerTicketListItem[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CustomerTicketMessage {
  id: string;
  senderType: string;
  senderName: string;
  body: string;
  attachments: CustomerPortalFile[];
  createdAt: string;
  isMine: boolean;
}

export interface CustomerTicketDetailResponse {
  id: string;
  ticketNo: string;
  subject: string;
  description: string;
  status: CustomerTicketStatus;
  attachments: CustomerPortalFile[];
  createdAt: string;
  closedAt: string | null;
  bookingId: string;
  unitNumber: string;
  messages: CustomerTicketMessage[];
}

export interface ReplyCustomerTicketRequest {
  body: string;
  files?: File[];
}

export interface ReplyCustomerTicketResponse {
  message: string;
  id: string;
  createdAt: string;
}

export interface CustomerTicketListParams {
  page?: number;
  pageSize?: number;
  bookingId?: string;
  status?: CustomerTicketStatus;
}

// ============================================
// Customer Portal - References
// ============================================

export interface CreateCustomerReferralRequest {
  name: string;
  phone: string;
  email?: string;
  projectId: string;
  remarks?: string;
}

export interface CreateCustomerReferralResponse {
  message: string;
  referral: {
    id: string;
    name: string;
    phone: string;
    email: string | null;
    remarks: string | null;
    createdAt: string;
    projectName: string;
  };
}

export type CustomerReferralStatus = "RECEIVED" | "IN_PROGRESS" | "BOOKED";

export interface CustomerReferral {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  remarks: string | null;
  projectId: string;
  projectName: string | null;
  status: CustomerReferralStatus;
  createdAt: string;
}

export type CustomerReferralsResponse = CustomerReferral[];
