import { CustomerAuthApi } from "@/api/allapis.api";
import { CustomerPortalApi } from "@/api/allapis.api";
import type {
  APIResponse,
  CustomerPortalInfoResponse,
  CustomerLoginRequest,
  CustomerLoginResponse,
  CustomerRequestOtpRequest,
  CustomerRequestOtpResponse,
  CustomerVerifyOtpRequest,
  CustomerVerifyOtpResponse,
  CustomerResetPasswordRequest,
  CustomerResetPasswordResponse,
  CustomerRefreshResponse,
  CustomerLogoutResponse,
  CustomerLogoutAllResponse,
  CustomerChangePasswordRequest,
  CustomerChangePasswordResponse,
  CustomerMeResponse,
  CustomerBookingsResponse,
  CustomerBookingDashboardResponse,
  CustomerBookingDetailResponse,
  CustomerBookingFormResponse,
  CustomerCostSheetResponse,
  CustomerPaymentScheduleResponse,
  CustomerPaymentsResponse,
  CustomerDemandsResponse,
  CustomerInterestResponse,
  CustomerAgreementsResponse,
  CustomerDocumentsResponse,
  CustomerFloorPlanResponse,
  GetNotificationsReturnType,
  UnreadNotificationCountReturnType,
  MarkAllNotificationsReadReturnType,
  MarkNotificationReadReturnType,
  CustomerServiceRequestsResponse,
  CreateCustomerServiceRequestRequest,
  CreateCustomerServiceRequestResponse,
  WithdrawCustomerServiceRequestResponse,
  CreateCustomerTicketResponse,
  CustomerTicketListResponse,
  CustomerTicketListParams,
  CustomerTicketDetailResponse,
  ReplyCustomerTicketResponse,
  CreateCustomerReferralRequest,
  CreateCustomerReferralResponse,
  CustomerReferralsResponse,
  CreateCustomerTicketRequest,
  ReplyCustomerTicketRequest,
} from "@/types/alltypes.types";

import type { AxiosResponse } from "axios";

// ============================================
// Common response handler
// ============================================

const getResponseData = async <T>(
  request: Promise<AxiosResponse<APIResponse<T>>>,
): Promise<T> => {
  const response = await request;

  if (!response.data.success) {
    throw response.data;
  }

  return response.data.data;
};

// ============================================
// Customer Authentication Services
// ============================================

export const CustomerAuthService = {
  // Portal branding
  getPortalInfo: (slug: string): Promise<CustomerPortalInfoResponse> =>
    getResponseData(CustomerAuthApi.getPortalInfo(slug)),

  // Login
  login: (data: CustomerLoginRequest): Promise<CustomerLoginResponse> =>
    getResponseData(CustomerAuthApi.login(data)),

  // Request OTP
  requestOtp: (
    data: CustomerRequestOtpRequest,
  ): Promise<CustomerRequestOtpResponse> =>
    getResponseData(CustomerAuthApi.requestOtp(data)),

  // Verify OTP
  verifyOtp: (
    data: CustomerVerifyOtpRequest,
  ): Promise<CustomerVerifyOtpResponse> =>
    getResponseData(CustomerAuthApi.verifyOtp(data)),

  // Reset password
  resetPassword: (
    data: CustomerResetPasswordRequest,
  ): Promise<CustomerResetPasswordResponse> =>
    getResponseData(CustomerAuthApi.resetPassword(data)),

  // Refresh token
  refresh: (): Promise<CustomerRefreshResponse> =>
    getResponseData(CustomerAuthApi.refresh()),

  // Logout current browser
  logout: (): Promise<CustomerLogoutResponse> =>
    getResponseData(CustomerAuthApi.logout()),

  // Logout all devices
  logoutAll: (): Promise<CustomerLogoutAllResponse> =>
    getResponseData(CustomerAuthApi.logoutAll()),

  // Change password
  changePassword: (
    data: CustomerChangePasswordRequest,
  ): Promise<CustomerChangePasswordResponse> =>
    getResponseData(CustomerAuthApi.changePassword(data)),

  // Current customer
  getMe: (): Promise<CustomerMeResponse> =>
    getResponseData(CustomerAuthApi.getMe()),
};

const getCustomerPortalData = async <T>(
  request: Promise<AxiosResponse<APIResponse<T>>>,
): Promise<T> => {
  const response = await request;

  if (!response.data.success) {
    throw response.data;
  }

  return response.data.data;
};

const createSupportFormData = (
  fields: Record<string, string>,
  files: File[] = [],
): FormData => {
  const formData = new FormData();

  Object.entries(fields).forEach(([key, value]) => {
    formData.append(key, value);
  });

  files.forEach((file) => {
    formData.append("files", file);
  });

  return formData;
};

export const CustomerPortalService = {
  // Units / dashboard
  getBookings: (): Promise<CustomerBookingsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getBookings()),

  getDashboard: (
    bookingId: string,
  ): Promise<CustomerBookingDashboardResponse> =>
    getCustomerPortalData(CustomerPortalApi.getDashboard(bookingId)),

  getBookingDetail: (
    bookingId: string,
  ): Promise<CustomerBookingDetailResponse> =>
    getCustomerPortalData(CustomerPortalApi.getBookingDetail(bookingId)),

  // Booking form
  getBookingForm: (bookingId: string): Promise<CustomerBookingFormResponse> =>
    getCustomerPortalData(CustomerPortalApi.getBookingForm(bookingId)),

  // Cost sheet
  getCostSheet: (bookingId: string): Promise<CustomerCostSheetResponse> =>
    getCustomerPortalData(CustomerPortalApi.getCostSheet(bookingId)),

  // Payment schedule
  getPaymentSchedule: (
    bookingId: string,
  ): Promise<CustomerPaymentScheduleResponse> =>
    getCustomerPortalData(CustomerPortalApi.getPaymentSchedule(bookingId)),

  // Payments
  getPayments: (bookingId: string): Promise<CustomerPaymentsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getPayments(bookingId)),

  // Statement of Account PDF
  downloadSoa: async (bookingId: string, download = true): Promise<Blob> => {
    const response = await CustomerPortalApi.downloadSoa(bookingId, download);

    return response.data;
  },

  // Demand letter
  getDemands: (bookingId: string): Promise<CustomerDemandsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getDemands(bookingId)),

  getInterest: (bookingId: string): Promise<CustomerInterestResponse> =>
    getCustomerPortalData(CustomerPortalApi.getInterest(bookingId)),

  // Agreements / documents
  getAgreements: (bookingId: string): Promise<CustomerAgreementsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getAgreements(bookingId)),

  getDocuments: (bookingId: string): Promise<CustomerDocumentsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getDocuments(bookingId)),

  getFloorPlan: (bookingId: string): Promise<CustomerFloorPlanResponse> =>
    getCustomerPortalData(CustomerPortalApi.getFloorPlan(bookingId)),

  // Notifications
  getNotifications: (
    page = 1,
    pageSize = 20,
  ): Promise<GetNotificationsReturnType> =>
    getCustomerPortalData(CustomerPortalApi.getNotifications(page, pageSize)),

  getUnreadCount: (): Promise<UnreadNotificationCountReturnType> =>
    getCustomerPortalData(CustomerPortalApi.getUnreadCount()),

  markAllNotificationsRead: (): Promise<MarkAllNotificationsReadReturnType> =>
    getCustomerPortalData(CustomerPortalApi.markAllNotificationsRead()),

  markNotificationRead: (
    notificationId: string,
  ): Promise<MarkNotificationReadReturnType> =>
    getCustomerPortalData(
      CustomerPortalApi.markNotificationRead(notificationId),
    ),

  // ============================================
  // Customer Portal - Manage Flat
  // ============================================

  getCustomerRequests: (
    bookingId: string,
  ): Promise<CustomerServiceRequestsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getCustomerRequests(bookingId)),

  createCustomerRequest: (
    bookingId: string,
    data: CreateCustomerServiceRequestRequest,
  ): Promise<CreateCustomerServiceRequestResponse> =>
    getCustomerPortalData(
      CustomerPortalApi.createCustomerRequest(bookingId, data),
    ),

  withdrawCustomerRequest: (
    requestId: string,
  ): Promise<WithdrawCustomerServiceRequestResponse> =>
    getCustomerPortalData(CustomerPortalApi.withdrawCustomerRequest(requestId)),

  // ============================================
  // Customer Portal - Tickets
  // ============================================

  createCustomerTicket: (
    bookingId: string,
    data: CreateCustomerTicketRequest,
  ): Promise<CreateCustomerTicketResponse> => {
    const formData = createSupportFormData(
      {
        subject: data.subject,
        description: data.description,
      },
      data.files,
    );

    return getCustomerPortalData(
      CustomerPortalApi.createCustomerTicket(bookingId, formData),
    );
  },

  getCustomerTickets: (
    params?: CustomerTicketListParams,
  ): Promise<CustomerTicketListResponse> =>
    getCustomerPortalData(CustomerPortalApi.getCustomerTickets(params)),

  getCustomerTicketDetail: (
    ticketId: string,
  ): Promise<CustomerTicketDetailResponse> =>
    getCustomerPortalData(CustomerPortalApi.getCustomerTicketDetail(ticketId)),

  replyCustomerTicket: (
    ticketId: string,
    data: ReplyCustomerTicketRequest,
  ): Promise<ReplyCustomerTicketResponse> => {
    const formData = createSupportFormData(
      {
        body: data.body,
      },
      data.files,
    );

    return getCustomerPortalData(
      CustomerPortalApi.replyCustomerTicket(ticketId, formData),
    );
  },

  // ============================================
  // Customer Portal - References
  // ============================================

  createCustomerReferral: (
    bookingId: string,
    data: CreateCustomerReferralRequest,
  ): Promise<CreateCustomerReferralResponse> =>
    getCustomerPortalData(
      CustomerPortalApi.createCustomerReferral(bookingId, data),
    ),

  getCustomerReferrals: (): Promise<CustomerReferralsResponse> =>
    getCustomerPortalData(CustomerPortalApi.getCustomerReferrals()),
};
