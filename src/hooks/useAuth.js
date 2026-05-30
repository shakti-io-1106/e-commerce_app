import { useDispatch, useSelector } from "react-redux";
import {
  loginUser,
  registerUser,
  logoutUser,
  getCurrentUser,
  clearError,
} from "../store/slices/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isLoading, error, success } = useSelector(
    (state) => state.auth,
  );

  return {
    user,
    isLoading,
    error,
    success,
    login: (credentials) => dispatch(loginUser(credentials)),
    register: (data) => dispatch(registerUser(data)),
    logout: () => dispatch(logoutUser()),
    getCurrentUser: () => dispatch(getCurrentUser()),
    clearError: () => dispatch(clearError()),
  };
};

export default useAuth;
