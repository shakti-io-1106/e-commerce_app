import api from "./api";
import { API_ENDPOINTS } from "../../utils/constants";

export const productService = {
  // Get all products with optional filters
  getProducts: (filters = {}) => {
    return api.get(API_ENDPOINTS.PRODUCTS.LIST, { params: filters });
  },

  // Get single product by ID
  getProductById: (id) => {
    return api.get(API_ENDPOINTS.PRODUCTS.DETAIL.replace(":id", id));
  },

  // Search products
  searchProducts: (query) => {
    return api.get(API_ENDPOINTS.PRODUCTS.SEARCH, { params: { q: query } });
  },
};

export default productService;
