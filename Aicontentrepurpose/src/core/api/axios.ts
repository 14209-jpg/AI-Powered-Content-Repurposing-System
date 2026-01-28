import axios from "axios";
import { env } from "../config/env";
import { attachInterceptors } from "./interceptors";

export const api = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 60_000,
});

attachInterceptors(api);
