import axios from "axios";

const crmAxiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/crm`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const customerPortalAxiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/customer-app`,
  headers: {
    "Content-Type": "application/json",
  },
});

export default crmAxiosInstance;
