import api from "./api";

/**
 * Get all doctors
 */
export const getDoctors = async () => {
  const response = await api.get("/doctors");
  return response.data;
};

/**
 * Get doctor by ID
 */
export const getDoctorById = async (id) => {
  const response = await api.get(`/doctors/${id}`);
  return response.data;
};

/**
 * Add new doctor (Admin only)
 */
export const addDoctor = async (doctor) => {
  const response = await api.post("/doctors", doctor);
  return response.data;
};

/**
 * Update doctor info
 */
export const updateDoctor = async (id, doctor) => {
  const response = await api.put(`/doctors/${id}`, doctor);
  return response.data;
};
