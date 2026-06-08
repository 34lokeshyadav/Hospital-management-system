import api from "./api";

/**
 * Get all patients
 */
export const getPatients = async () => {
  const response = await api.get("/patients");
  return response.data?.data ?? response.data;
};

/**
 * Get patient by ID
 */
export const getPatientById = async (id) => {
  const response = await api.get(`/patients/${id}`);
  return response.data?.data ?? response.data;
};

/**
 * Add new patient (Admin only)
 */
export const addPatient = async (patient) => {
  const response = await api.post("/patients", patient);
  return response.data;
};

/**
 * Update patient info
 */
export const updatePatient = async (id, patient) => {
  const response = await api.put(`/patients/${id}`, patient);
  return response.data;
};

/**
 * Delete a patient
 */
export const deletePatient = async (id) => {
  const response = await api.delete(`/patients/${id}`);
  return response.data;
};
