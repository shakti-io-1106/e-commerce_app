import api from "./api";
import { API_ENDPOINTS } from "../../utils/constants";
import {
  setAuthToken,
  setUser,
  getAuthToken,
  removeAuthToken,
  removeUser,
} from "../../utils/helpers";

export const authService = {
  // Register new user
  register: async (data) => {
    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, data);
    if (response.token) {
      setAuthToken(response.token);
      setUser(response.user);
    }
    return response;
  },

  // Login user
  login: async (credentials) => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    if (response.token) {
      setAuthToken(response.token);
      setUser(response.user);
    }
    return response;
  },

  // Get current user
  getCurrentUser: async () => {
    if (!getAuthToken()) return null;
    return api.get(API_ENDPOINTS.AUTH.ME);
  },

  // Logout
  logout: () => {
    removeAuthToken();
    removeUser();
    return api.post(API_ENDPOINTS.AUTH.LOGOUT);
  },
};

export default authService;
