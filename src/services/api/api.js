import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";
import { getAuthToken, removeAuthToken } from "../../utils/helpers";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Handle responses
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      removeAuthToken();
      window.location.href = "/auth/login";
    }
    return Promise.reject(error.response?.data || error);
  },
);

export default api;
