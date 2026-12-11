import axios from "axios";
import { getTokenStorage } from "../utils/storage";

const Base_URL = "https://route-posts.routemisr.com";

const axiosinstance = axios.create({
  baseURL: Base_URL,
  // headers: { "Content-Type": "application/json" },
  timeout: 1000,
});

axiosinstance.interceptors.request.use((config) => {
  const token = getTokenStorage();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosinstance;
