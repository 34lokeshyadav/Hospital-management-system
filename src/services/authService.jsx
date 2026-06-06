import api from "./api";

/**
 * Login user
 * @param {Object} credentials - { email, password }
 */
export const loginUser = async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials); // ✅ resolves to /api/auth/login
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Register user
 * @param {Object} details - { name, email, password, role }
 */
export const registerUser = async (details) => {
  try {
    const response = await api.post("/auth/register", details); // ✅ resolves to /api/auth/register
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
