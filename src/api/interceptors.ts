
import { axiosInstance } from "./client";
import refreshAccessToken from "./refreshHelper";

import axios, {
  type InternalAxiosRequestConfig,
} from "axios";

import toast from "react-hot-toast";

import type { ErrorResponseType } from "@/types/alltypes.types";
import { useAuthStore } from "@/store/useAuthStrore";

// ============================================
// Request Config Types
// ============================================

interface CustomAxiosRequestConfig
  extends InternalAxiosRequestConfig {
  _retry?: boolean;
  skipAuthRefresh?: boolean;
}

// ============================================
// Shared Refresh Promise
// Prevent multiple simultaneous refresh calls
// ============================================

let refreshPromise: Promise<string> | null = null;

// ============================================
// API Error Handler
// ============================================

export const ApiErrorHandlerFunction = (error: unknown) => {
  if (axios.isAxiosError<ErrorResponseType>(error)) {
    const message =
      error.response?.data?.message?.message ??
      error.message ??
      "Something went wrong";

    toast.error(message, {
      position: "top-center",
    });

    if (import.meta.env.DEV) {
      console.error(error);
    }

    return;
  }

  if (error instanceof Error) {
    toast.error(error.message);
    return;
  }

  toast.error("Unexpected error occurred.");
};

// ============================================
// Endpoints that must never trigger refresh
// ============================================

const isExcludedFromRefresh = (url: string) => {
  const excludedEndpoints = [
    "/customers/auth/login",
    "/customers/auth/otp/request",
    "/customers/auth/otp/verify",
    "/customers/auth/password/reset",
    "/customers/auth/refresh",
    "/customers/auth/logout",
    "/customers/auth/logout-all",
  ];

  return excludedEndpoints.some((endpoint) =>
    url.includes(endpoint),
  );
};

// ============================================
// Setup Interceptors
// ============================================

export function setupInterceptors() {
  // ------------------------------------------
  // Request Interceptor
  // ------------------------------------------

  axiosInstance.interceptors.request.use(
    (config) => {
      const token = useAuthStore.getState().token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        delete config.headers.Authorization;
      }

      if (config.data instanceof FormData) {
        delete config.headers["Content-Type"];
      } else if (!config.headers["Content-Type"]) {
        config.headers["Content-Type"] = "application/json";
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  // ------------------------------------------
  // Response Interceptor
  // ------------------------------------------

  axiosInstance.interceptors.response.use(
    (response) => {
      // Preserve file responses.
      if (
        response.config.responseType === "blob" ||
        response.config.responseType === "arraybuffer"
      ) {
        return response;
      }

      const apiResponse = response.data;

      if (
        apiResponse &&
        typeof apiResponse === "object" &&
        "success" in apiResponse &&
        apiResponse.success === false
      ) {
        ApiErrorHandlerFunction(apiResponse);
        return Promise.reject(apiResponse);
      }

      return response;
    },

    async (error) => {
      const originalRequest =
        error.config as CustomAxiosRequestConfig | undefined;

      if (!originalRequest) {
        return Promise.reject(error);
      }

      const status = error.response?.status;
      const requestUrl = originalRequest.url ?? "";

      // Only handle unauthorized responses.
      if (status !== 401) {
        ApiErrorHandlerFunction(error);
        return Promise.reject(error);
      }

      // Never retry excluded auth endpoints.
      if (
        originalRequest.skipAuthRefresh ||
        isExcludedFromRefresh(requestUrl)
      ) {
        return Promise.reject(error);
      }

      // Prevent infinite retry loops.
      if (originalRequest._retry) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        // Reuse the same refresh request if another API
        // request has already started refreshing.
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken();
        }

        const newAccessToken = await refreshPromise;

        // Update Zustand with the new access token.
        useAuthStore.getState().setToken(newAccessToken);

        // Retry the original failed request.
        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error(
          "Unable to refresh customer access token:",
          refreshError,
        );

        useAuthStore.getState().logout();

        // Avoid redirecting repeatedly if already on auth page.
        if (window.location.pathname !== "/auth") {
          window.location.replace("/auth");
        }

        return Promise.reject(refreshError);
      } finally {
        refreshPromise = null;
      }
    },
  );
}
