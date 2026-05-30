// API Configuration
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "authToken",
  USER: "user",
  CART: "cart",
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  PRODUCTS: {
    LIST: "/products",
    DETAIL: "/products/:id",
    SEARCH: "/products/search",
  },
  CART: {
    GET: "/cart",
    ADD: "/cart/add",
    UPDATE: "/cart/update/:id",
    REMOVE: "/cart/remove/:id",
  },
  ORDERS: {
    CREATE: "/orders",
    LIST: "/orders",
    DETAIL: "/orders/:id",
  },
  USER: {
    PROFILE: "/user/profile",
    UPDATE: "/user/profile",
  },
};
