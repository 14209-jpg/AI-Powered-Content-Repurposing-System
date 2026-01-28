import type { AxiosInstance } from "axios";
import { getAccessToken } from "../auth/tokenStorage";

export function attachInterceptors(api: AxiosInstance) {
  api.interceptors.request.use(async (config) => {
    const token = await getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  api.interceptors.response.use(
    (res) => res,
    (err) => {
      // Keep simple for now (FYP): just rethrow
      return Promise.reject(err);
    }
  );
}
