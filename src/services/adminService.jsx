import api from "./api";

/**
 * Get all admins
 */
export const getAdmins = async () => {
  const response = await api.get("/admins");
  return response.data?.data ?? response.data;
};

/**
 * Check admin exists by email
 */
export const checkAdminExists = async (email) => {
  if (!email) return false;
  try {
    const admins = await getAdmins();
    const normalized = String(email).trim().toLowerCase();
    return admins.some((a) => String(a.email || a.adminEmail || "").trim().toLowerCase() === normalized);
  } catch (err) {
    // If the backend doesn't expose /admins, fallback to false so login flow proceeds to existing error handling
    console.error("checkAdminExists error:", err);
    return false;
  }
};

/**
 * Register a new admin. The backend should validate the provided secretKey and not persist it.
 */
export const registerAdmin = async (admin) => {
  // Expecting backend route POST /admins/register that validates secretKey and creates admin
  const response = await api.post("/admins/register", admin);
  return response.data;
};

export default {
  getAdmins,
  checkAdminExists,
  registerAdmin,
};
