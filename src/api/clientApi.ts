import type { TTokens } from "@/features/auth/types/types";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

apiClient.interceptors.request.use(
  (config) => {
    const isRemember = JSON.parse(localStorage.getItem("checked") ?? "false");
    const tokensStable = JSON.parse(
      localStorage.getItem("tokens") ?? "{}"
    ) as TTokens;

    const tokensSessional = JSON.parse(
      sessionStorage.getItem("tokens") ?? "{}"
    ) as TTokens;

    if (tokensStable || tokensSessional) {
      config.headers.Authorization = `Bearer ${
        isRemember ? tokensStable.accessToken : tokensSessional.accessToken
      }`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("tokens");
      sessionStorage.removeItem("tokens");
      localStorage.removeItem("checked");
    }

    return Promise.reject(error);
  }
);

export const api = {
  get: <T>(url: string, config?: any) =>
    apiClient.get<T>(url, config).then((res) => res.data),

  post: <T>(url: string, data?: any, config?: any) =>
    apiClient.post<T>(url, data, config).then((res) => res.data),
};
