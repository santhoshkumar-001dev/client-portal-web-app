
import { create } from "zustand";
import type {
  CustomerLoginResponse,
  CustomerOrganization,
  CustomerProfile,
} from "@/types/alltypes.types";

export type AuthStatus =
  | "booting"
  | "authenticated"
  | "unauthenticated";

interface AuthState {
  // Customer authentication
  customer: CustomerProfile | null;
  token: string | null;
  organization: CustomerOrganization | null;
  authStatus: AuthStatus;

  // Authentication
  login: (data: CustomerLoginResponse) => void;
  logout: () => void;

  // Customer profile
  setCustomer: (customer: CustomerProfile) => void;
  updateCustomer: (data: Partial<CustomerProfile>) => void;

  // Token
  setToken: (token: string) => void;

  // Auth status
  setAuthStatus: (status: AuthStatus) => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  // Initial state
  customer: null,
  token: null,
  organization: null,
  authStatus: "booting",

  // Login
  login: (data) => {
    set({
      customer: data.customer,
      organization: data.customer.organization,
      token: data.accessToken,
      authStatus: "authenticated",
    });
  },

  // Logout
  logout: () => {
    set({
      customer: null,
      token: null,
      organization: null,
      authStatus: "unauthenticated",
    });
  },

  // Set customer
  setCustomer: (customer) => {
    set({
      customer,
      organization: customer.organization,
      authStatus: "authenticated",
    });
  },

  // Update customer
  updateCustomer: (data) => {
    const currentCustomer = get().customer;

    if (!currentCustomer) return;

    const updatedCustomer = {
      ...currentCustomer,
      ...data,
      organization:
        data.organization ?? currentCustomer.organization,
    };

    set({
      customer: updatedCustomer,
      organization: updatedCustomer.organization,
    });
  },

  // Update token
  setToken: (token) => {
    set({ token });
  },

  // Update authentication status
  setAuthStatus: (status) => {
    set({ authStatus: status });
  },
}));
