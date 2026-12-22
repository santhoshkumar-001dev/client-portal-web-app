
import axios from "axios";

type RefreshResponse = {
  accessToken: string;
};

type RefreshApiResponse = {
  success: boolean;
  data: RefreshResponse;
  message?: {
    message?: string;
  };
};

const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const refreshAccessToken = async (): Promise<string> => {
  const response = await refreshClient.post<RefreshApiResponse>(
    "/customers/auth/refresh",
  );

  const accessToken = response.data?.data?.accessToken;

  if (!response.data?.success || !accessToken) {
    throw new Error(
      response.data?.message?.message ||
        "Unable to refresh access token.",
    );
  }

  return accessToken;
};

export default refreshAccessToken;
