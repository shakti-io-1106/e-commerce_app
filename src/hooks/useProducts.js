import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  fetchProductById,
  setFilters,
  clearFilters,
} from "../store/slices/productSlice";
import { useEffect } from "react";

export const useProducts = () => {
  const dispatch = useDispatch();
  const { products, selectedProduct, isLoading, error, filters } = useSelector(
    (state) => state.products,
  );

  const loadProducts = (filterParams = {}) => {
    dispatch(fetchProducts(filterParams));
  };

  const loadProductById = (id) => {
    dispatch(fetchProductById(id));
  };

  useEffect(() => {
    loadProducts(filters);
  }, []);

  return {
    products,
    selectedProduct,
    isLoading,
    error,
    filters,
    loadProducts,
    loadProductById,
    setFilters: (newFilters) => dispatch(setFilters(newFilters)),
    clearFilters: () => dispatch(clearFilters()),
  };
};

export default useProducts;
