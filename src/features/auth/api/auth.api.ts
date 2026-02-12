import { api } from "@/api/clientApi";
import type { TLoginPayload, TLoginResponse } from "../types/types";

export const authApi = {
  login: async (credentials: TLoginPayload): Promise<TLoginResponse> => {
    return api.post<TLoginResponse>("/auth/login", credentials);
  },
  user: async (): Promise<TLoginResponse> => {
    return api.get<TLoginResponse>("/auth/me");
  },
};
