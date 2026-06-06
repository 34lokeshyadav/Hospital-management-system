import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/**
 * Custom hook to access authentication context
 * Provides user info, login, register, and logout functions
 */
export default function useAuth() {
  const { user, login, register, logout } = useContext(AuthContext);
  return { user, login, register, logout };
}
