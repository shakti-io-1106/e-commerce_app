import Cookie from "js-cookie";
import { STORAGE_KEYS } from "./constants";

export const setAuthToken = (token) => {
  if (token) {
    Cookie.set(STORAGE_KEYS.AUTH_TOKEN, token, { expires: 7 });
  }
};

export const getAuthToken = () => {
  return Cookie.get(STORAGE_KEYS.AUTH_TOKEN);
};

export const removeAuthToken = () => {
  Cookie.remove(STORAGE_KEYS.AUTH_TOKEN);
};

export const setUser = (user) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem(STORAGE_KEYS.USER);
  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export const calculateTotal = (items) => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};
