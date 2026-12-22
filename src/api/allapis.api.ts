import { axiosInstance } from "./client";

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
} from "@/types/alltypes.types";

import type { AxiosResponse } from "axios";

const CUSTOMER_AUTH_URL = "/customers/auth";
const CUSTOMER_PORTAL_URL = "/customers";

export const CustomerAuthApi = {
  // ============================================
  // Portal branding
  // ============================================

  getPortalInfo: (
    slug: string,
  ): Promise<AxiosResponse<APIResponse<CustomerPortalInfoResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_AUTH_URL}/portal/${encodeURIComponent(slug)}`,
    ),

  // ============================================
  // Login
  // ============================================

  login: (
    data: CustomerLoginRequest,
  ): Promise<AxiosResponse<APIResponse<CustomerLoginResponse>>> =>
    axiosInstance.post(`${CUSTOMER_AUTH_URL}/login`, data),

  // ============================================
  // OTP
  // ============================================

  requestOtp: (
    data: CustomerRequestOtpRequest,
  ): Promise<AxiosResponse<APIResponse<CustomerRequestOtpResponse>>> =>
    axiosInstance.post(`${CUSTOMER_AUTH_URL}/otp/request`, data),

  verifyOtp: (
    data: CustomerVerifyOtpRequest,
  ): Promise<AxiosResponse<APIResponse<CustomerVerifyOtpResponse>>> =>
    axiosInstance.post(`${CUSTOMER_AUTH_URL}/otp/verify`, data),

  // ============================================
  // Password reset
  // ============================================

  resetPassword: (
    data: CustomerResetPasswordRequest,
  ): Promise<AxiosResponse<APIResponse<CustomerResetPasswordResponse>>> =>
    axiosInstance.post(`${CUSTOMER_AUTH_URL}/password/reset`, data),

  // ============================================
  // Refresh token
  // ============================================

  refresh: (): Promise<AxiosResponse<APIResponse<CustomerRefreshResponse>>> =>
    axiosInstance.post(`${CUSTOMER_AUTH_URL}/refresh`),

  // ============================================
  // Logout
  // ============================================

  logout: (): Promise<AxiosResponse<APIResponse<CustomerLogoutResponse>>> =>
    axiosInstance.post(`${CUSTOMER_AUTH_URL}/logout`),

  logoutAll: (): Promise<
    AxiosResponse<APIResponse<CustomerLogoutAllResponse>>
  > => axiosInstance.post(`${CUSTOMER_AUTH_URL}/logout-all`),

  // ============================================
  // Change password
  // ============================================

  changePassword: (
    data: CustomerChangePasswordRequest,
  ): Promise<AxiosResponse<APIResponse<CustomerChangePasswordResponse>>> =>
    axiosInstance.patch(`${CUSTOMER_AUTH_URL}/password`, data),

  // ============================================
  // Current customer
  // ============================================

  getMe: (): Promise<AxiosResponse<APIResponse<CustomerMeResponse>>> =>
    axiosInstance.get(`${CUSTOMER_AUTH_URL}/me`),
};

export const CustomerPortalApi = {
  // Units / dashboard
  getBookings: (): Promise<
    AxiosResponse<APIResponse<CustomerBookingsResponse>>
  > => axiosInstance.get(`${CUSTOMER_PORTAL_URL}/bookings`),

  getDashboard: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerBookingDashboardResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/dashboard`,
    ),

  getBookingDetail: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerBookingDetailResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}`,
    ),

  // Booking form
  getBookingForm: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerBookingFormResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/booking-form`,
    ),

  // Cost sheet
  getCostSheet: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerCostSheetResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/cost-sheet`,
    ),

  // Payment schedule
  getPaymentSchedule: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerPaymentScheduleResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/payment-schedule`,
    ),

  // Payments
  getPayments: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerPaymentsResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/payments`,
    ),

  // Statement of Account PDF — raw binary response, not APIResponse
  downloadSoa: (
    bookingId: string,
    download = true,
  ): Promise<AxiosResponse<Blob>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/payments/soa`,
      {
        params: { download },
        responseType: "blob",
      },
    ),

  // Demand letter
  getDemands: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerDemandsResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/demands`,
    ),

  getInterest: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerInterestResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/interest`,
    ),

  // Agreements / documents
  getAgreements: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerAgreementsResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/agreements`,
    ),

  getDocuments: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerDocumentsResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/documents`,
    ),

  getFloorPlan: (
    bookingId: string,
  ): Promise<AxiosResponse<APIResponse<CustomerFloorPlanResponse>>> =>
    axiosInstance.get(
      `${CUSTOMER_PORTAL_URL}/bookings/${encodeURIComponent(bookingId)}/floor-plan`,
    ),

  // Notifications

getNotifications: (
  page = 1,
  pageSize = 20,
): Promise<AxiosResponse<APIResponse<GetNotificationsReturnType>>> =>
  axiosInstance.get(`${CUSTOMER_PORTAL_URL}/notifications`, {
    params: { page, pageSize },
  }),

getUnreadCount: (): Promise<
  AxiosResponse<APIResponse<UnreadNotificationCountReturnType>>
> =>
  axiosInstance.get(`${CUSTOMER_PORTAL_URL}/notifications/unread-count`),

markAllNotificationsRead: (): Promise<
  AxiosResponse<APIResponse<MarkAllNotificationsReadReturnType>>
> =>
  axiosInstance.patch(`${CUSTOMER_PORTAL_URL}/notifications/read-all`),

markNotificationRead: (
  notificationId: string,
): Promise<AxiosResponse<APIResponse<MarkNotificationReadReturnType>>> =>
  axiosInstance.patch(
    `${CUSTOMER_PORTAL_URL}/notifications/${encodeURIComponent(notificationId)}/read`,
  ),

  // ============================================
// Customer Portal - Manage Flat
// ============================================

getCustomerRequests: (
  bookingId: string,
): Promise<AxiosResponse<APIResponse<CustomerServiceRequestsResponse>>> =>
  axiosInstance.get(
    `${CUSTOMER_PORTAL_URL}/bookings/${bookingId}/requests`,
  ),

createCustomerRequest: (
  bookingId: string,
  data: CreateCustomerServiceRequestRequest,
): Promise<
  AxiosResponse<APIResponse<CreateCustomerServiceRequestResponse>>
> =>
  axiosInstance.post(
    `${CUSTOMER_PORTAL_URL}/bookings/${bookingId}/requests`,
    data,
  ),

withdrawCustomerRequest: (
  requestId: string,
): Promise<
  AxiosResponse<APIResponse<WithdrawCustomerServiceRequestResponse>>
> =>
  axiosInstance.patch(
    `${CUSTOMER_PORTAL_URL}/requests/${requestId}/withdraw`,
  ),

// ============================================
// Customer Portal - Tickets
// ============================================

createCustomerTicket: (
  bookingId: string,
  data: FormData,
): Promise<
  AxiosResponse<APIResponse<CreateCustomerTicketResponse>>
> =>
  axiosInstance.post(
    `${CUSTOMER_PORTAL_URL}/bookings/${bookingId}/tickets`,
    data,
  ),

getCustomerTickets: (
  params?: CustomerTicketListParams,
): Promise<AxiosResponse<APIResponse<CustomerTicketListResponse>>> =>
  axiosInstance.get(`${CUSTOMER_PORTAL_URL}/tickets`, {
    params,
  }),

getCustomerTicketDetail: (
  ticketId: string,
): Promise<
  AxiosResponse<APIResponse<CustomerTicketDetailResponse>>
> =>
  axiosInstance.get(
    `${CUSTOMER_PORTAL_URL}/tickets/${ticketId}`,
  ),

replyCustomerTicket: (
  ticketId: string,
  data: FormData,
): Promise<
  AxiosResponse<APIResponse<ReplyCustomerTicketResponse>>
> =>
  axiosInstance.post(
    `${CUSTOMER_PORTAL_URL}/tickets/${ticketId}/messages`,
    data,
  ),

// ============================================
// Customer Portal - References
// ============================================

createCustomerReferral: (
  bookingId: string,
  data: CreateCustomerReferralRequest,
): Promise<
  AxiosResponse<APIResponse<CreateCustomerReferralResponse>>
> =>
  axiosInstance.post(
    `${CUSTOMER_PORTAL_URL}/bookings/${bookingId}/references`,
    data,
  ),

getCustomerReferrals: (): Promise<
  AxiosResponse<APIResponse<CustomerReferralsResponse>>
> =>
  axiosInstance.get(`${CUSTOMER_PORTAL_URL}/references`),

};