import api from "./api";
import { API_ENDPOINTS } from "../../utils/constants";

export const orderService = {
  // Create new order
  createOrder: (orderData) => {
    return api.post(API_ENDPOINTS.ORDERS.CREATE, orderData);
  },

  // Get all orders for current user
  getOrders: () => {
    return api.get(API_ENDPOINTS.ORDERS.LIST);
  },

  // Get single order by ID
  getOrderById: (id) => {
    return api.get(API_ENDPOINTS.ORDERS.DETAIL.replace(":id", id));
  },
};

export default orderService;
